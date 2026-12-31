/* Pure functions shared with the source repository's tests. No network or storage. */

// Keep the original tokens: parsing and re-serializing JS numbers would round long IDs.
// Each child keeps its own key so duplicate keys and the order of numeric keys survive.
export function parseJson(text) {
    let at = 0;
    let count = 0;
    let duplicates = 0;
    const scalar = /true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/y;
    const spaces = /[\t\n\r ]*/y;
    function space() {
        spaces.lastIndex = at;
        spaces.exec(text);
        at = spaces.lastIndex;
    }
    function fail(message) {
        const error = new SyntaxError(message);
        error.offset = at;
        // Report code points rather than UTF-16 units, keeping the offset for selection.
        let line = 1, column = 1, cr = false;
        for (const c of text.slice(0, at)) {
            if (c === '\r' || c === '\n') {
                if (!(cr && c === '\n')) line++;
                column = 1;
            } else column++;
            cr = c === '\r';
        }
        error.line = line;
        error.column = column;
        throw error;
    }
    function string() {
        const start = at++;
        while (at < text.length) {
            const ch = text[at];
            if (ch === '"') return text.slice(start, ++at);
            if (ch < ' ') fail('字符串中包含未转义的换行或控制字符');
            if (ch === '\\') {
                at++;
                if (text[at] === 'u') {
                    if (!/^[a-f\d]{4}$/i.test(text.slice(at + 1, at + 5))) fail('Unicode 转义需要 4 位十六进制数');
                    at += 4;
                } else if (!'"\\/bfnrt'.includes(text[at])) {
                    fail('无效的转义字符');
                }
            }
            at++;
        }
        fail('字符串末尾缺少双引号');
    }
    function value(depth) {
        space();
        if (++count > 100000 || depth > 150) throw new RangeError('节点超过 10 万个或层级超过 150 层，请拆分后预览');
        const ch = text[at];
        if (ch === '"') return { type: 'string', raw: string() };
        if (ch !== '{' && ch !== '[') {
            scalar.lastIndex = at;
            const token = scalar.exec(text);
            if (!token) fail(ch === "'" ? '字符串需要使用双引号' : '此处需要一个 JSON 值');
            at = scalar.lastIndex;
            const raw = token[0];
            return { type: raw === 'null' ? 'null' : /^(true|false)$/.test(raw) ? 'boolean' : 'number', raw };
        }
        const object = ch === '{';
        const end = object ? '}' : ']';
        const keys = object ? new Set() : null;
        const children = [];
        at++;
        space();
        if (text[at] !== end) {
            for (;;) {
                let key;
                if (object) {
                    if (text[at] !== '"') fail('对象的键需要用双引号括起来');
                    key = string();
                    const decoded = JSON.parse(key);
                    if (keys.has(decoded)) duplicates++;
                    keys.add(decoded);
                    space();
                    if (text[at] !== ':') fail('键名后缺少冒号');
                    at++;
                }
                const child = value(depth + 1);
                if (object) child.key = key;
                children.push(child);
                space();
                if (text[at] === end) break;
                if (text[at] !== ',') fail('此处需要逗号或 ' + end);
                const comma = at++;
                space();
                if (text[at] === end) {
                    at = comma;
                    fail('最后一项后面不能有逗号');
                }
            }
        }
        at++;
        return { type: object ? 'object' : 'array', children };
    }
    const root = value(0);
    space();
    if (at !== text.length) fail('JSON 末尾有多余内容');
    return { root, count, duplicates };
}

export function printJson(node, spaces = 2) {
    const indent = ' '.repeat(spaces);
    const sep = spaces ? ': ' : ':';
    let padding = 0;
    function line(depth, count = 1) {
        if (!spaces) return '';
        padding += count * (1 + depth * spaces);
        if (padding > 8 * 1024 * 1024) throw new RangeError('展开后的缩进过长，请压缩或分段处理');
        return '\n' + indent.repeat(depth);
    }
    function write(item, depth) {
        if (!item.children) return item.raw;
        const [open, close] = item.type === 'object' ? '{}' : '[]';
        if (!item.children.length) return open + close;
        const gap = line(depth + 1, item.children.length);
        const parts = item.children.map(child => (child.key ? child.key + sep : '') + write(child, depth + 1));
        return open + gap + parts.join(',' + gap) + line(depth) + close;
    }
    return write(node, 0);
}

// Store time as integer nanoseconds, including dates before 1970.
const scale = { s: 1000000000n, ms: 1000000n, us: 1000n, ns: 1n };
export function readStamp(source, unit) {
    const text = source.trim();
    if (!/^-?\d{1,21}$/.test(text)) throw new Error('请输入整数时间戳，支持负数');
    const digits = text.replace(/^-/, '').length;
    if (unit === 'auto') unit = digits <= 10 ? 's' : digits <= 13 ? 'ms' : digits <= 16 ? 'us' : 'ns';
    return { ns: BigInt(text) * scale[unit], unit };
}

export function readDate(source, zone) {
    const match = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2})(?:\.(\d{1,9}))?)?)?(Z|[+-]\d{2}:?\d{2})?$/i.exec(source.trim());
    if (!match) throw new Error('请输入类似 2025-01-01 08:00:00 的时间，或 ISO 8601 日期');
    const [y, m, d, hh, mm, ss] = match.slice(1, 7).map(v => Number(v || 0));
    const fraction = BigInt((match[7] || '').padEnd(9, '0'));
    const offset = match[8];
    const local = !offset && zone === 'local';
    const date = new Date(0);
    if (local) {
        date.setFullYear(y, m - 1, d);
        date.setHours(hh, mm, ss, 0);
    } else {
        date.setUTCFullYear(y, m - 1, d);
        date.setUTCHours(hh, mm, ss, 0);
    }
    const fields = dateParts(date, local);
    if (!y || [y, m, d, hh, mm, ss].some((v, i) => fields[i] !== v)) throw new Error('日期或时间不存在，请检查年月日和时分秒');
    let minutes = zone === 'beijing' ? 480 : 0;
    if (offset) {
        const hours = Number(offset.slice(1, 3)) || 0;
        const mins = Number(offset.slice(-2)) || 0;
        if (hours > 23 || mins > 59) throw new Error('时区偏移无效');
        minutes = (offset[0] === '-' ? -1 : 1) * (hours * 60 + mins);
    }
    return BigInt(date.getTime() - minutes * 60000) * scale.ms + fraction;
}
function dateParts(date, local) {
    return local ? [date.getFullYear(), date.getMonth() + 1, date.getDate(), date.getHours(), date.getMinutes(), date.getSeconds()]
        : [date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate(), date.getUTCHours(), date.getUTCMinutes(), date.getUTCSeconds()];
}
export function timeValues(ns, zone) {
    const remainder = (ns % scale.s + scale.s) % scale.s;
    const whole = ns - remainder;
    const date = new Date(Number(whole / scale.ms));
    const chosen = new Date(date.getTime() + (zone === 'beijing' ? 28800000 : 0));
    const parts = dateParts(chosen, zone === 'local');
    if (!Number.isFinite(chosen.getTime()) || parts[0] < 1 || parts[0] > 9999) throw new Error('时间超出范围，请检查单位和位数');
    const padded = parts.map((v, i) => String(v).padStart(i ? 2 : 4, '0'));
    const tail = remainder.toString().padStart(9, '0').replace(/(000){1,2}$/, '');
    const decimal = remainder ? '.' + tail : '';
    const time = padded.slice(0, 3).join('-') + ' ' + padded.slice(3).join(':') + decimal;
    const result = { time, iso: date.toISOString().replace('.000Z', decimal + 'Z') };
    for (const [key, step] of Object.entries(scale)) result[key] = String(whole / step + remainder / step);
    return result;
}

// Accept only IP literals. Local and special-use addresses never go to a public lookup service.
function v4scope(parts) {
    const [a, b, c] = parts;
    if (a === 127) return '回环地址';
    if (a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)) return '内网地址';
    if (a === 169 && b === 254) return '链路本地地址';
    if (a === 100 && b >= 64 && b <= 127) return '运营商共享地址';
    if (a === 0 || a >= 224 || (a === 192 && ((b === 0 && (c === 0 || c === 2)) || (b === 88 && c === 99))) ||
        (a === 198 && (b === 18 || b === 19 || (b === 51 && c === 100))) || (a === 203 && b === 0 && c === 113)) return '特殊用途地址';
    return '';
}
export function parseIP(input) {
    const text = input.trim();
    const invalid = () => { throw new Error('请输入单个 IPv4 或 IPv6 地址，不含域名、端口或网址'); };
    if (!text.includes(':')) {
        const parts = text.split('.');
        if (parts.length !== 4 || parts.some(v => !/^(0|[1-9]\d{0,2})$/.test(v) || Number(v) > 255)) invalid();
        return { ip: text, version: 'IPv4', scope: v4scope(parts.map(Number)) };
    }
    if (text.length > 45 || !/^[\da-f:.]+$/i.test(text)) invalid();
    let ip;
    try {
        ip = new URL('https://[' + text + ']/').hostname.slice(1, -1);
    } catch { invalid(); }
    let scope = '';
    if (ip === '::1') scope = '回环地址';
    else if (/^f[cd][0-9a-f]{2}:/.test(ip)) scope = '内网地址';
    else if (/^fe[89ab][0-9a-f]:/.test(ip)) scope = '链路本地地址';
    else if (!/^[23][0-9a-f]{3}:/.test(ip) || /^(2001:(db8|2|10|20):|3fff:|2002:)/.test(ip)) scope = '特殊用途地址';
    return { ip, version: 'IPv6', scope };
}

export function convertText(input, mode, decode) {
    if (mode === 'url') {
        try { return decode ? decodeURIComponent(input) : encodeURIComponent(input); }
        catch { throw new Error('URL 编码无效，请检查百分号和 UTF-8 字符'); }
    }
    if (decode) {
        try {
            const raw = atob(input.replace(/-/g, '+').replace(/_/g, '/'));
            return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(Uint8Array.from(raw, c => c.charCodeAt(0)));
        } catch { throw new Error('无法解码，请检查是否为 UTF-8 文本的 Base64 编码'); }
    }
    const bytes = new TextEncoder().encode(input);
    const parts = [];
    for (let i = 0; i < bytes.length; i += 8192) parts.push(String.fromCharCode(...bytes.subarray(i, i + 8192)));
    return btoa(parts.join(''));
}

// Exact line comparison using a bounded longest-common-subsequence table.
export function compareLines(before, after, trim) {
    const split = s => s === '' ? [] : s.split(/\r\n|\r|\n/);
    const a = split(before), b = split(after);
    const keys = lines => trim ? lines.map(s => s.trim()) : lines;
    const x = keys(a), y = keys(b);
    const rows = [];
    let i = 0, j = 0, m = a.length, n = b.length;
    const same = () => rows.push({ type: 'same', text: a[i], left: ++i, right: ++j });
    while (i < m && j < n && x[i] === y[j]) same();
    while (i < m && j < n && x[m - 1] === y[n - 1]) { m--; n--; }
    const stride = n - j + 1, start = i;
    const size = (m - i + 1) * stride;
    if (size > 4000000) throw new Error('差异范围过大，请分段对比');
    const lcs = new Uint16Array(size);
    const pos = (u, v) => (u - start) * stride + v - start;
    for (let u = m - 1; u >= i; u--) {
        for (let v = n - 1; v >= j; v--) {
            const p = pos(u, v);
            lcs[p] = x[u] === y[v] ? lcs[p + stride + 1] + 1 : Math.max(lcs[p + stride], lcs[p + 1]);
        }
    }
    while (i < m || j < n) {
        if (i < m && j < n && x[i] === y[j]) same();
        else if (j === n || (i < m && lcs[pos(i + 1, j)] >= lcs[pos(i, j + 1)])) {
            rows.push({ type: 'remove', text: a[i], left: ++i });
        } else rows.push({ type: 'add', text: b[j], right: ++j });
    }
    while (i < a.length) same();
    return rows;
}

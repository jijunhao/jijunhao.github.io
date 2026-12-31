import { parseJson, printJson, readStamp, readDate, timeValues, parseIP, convertText, compareLines } from './tools-core.js';

const byId = id => document.getElementById(id);
const bench = byId('workbench');
const node = (tag, name, text) => {
    const el = document.createElement(tag);
    if (name) el.className = name;
    if (text !== undefined) el.textContent = text;
    return el;
};
let noticeTimer;
function notice(message) {
    const box = byId('tools-notice');
    box.textContent = message;
    box.hidden = false;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => { box.hidden = true; }, 2200);
}
async function copy(text) {
    if (!text) return notice('没有可复制的内容');
    try {
        await navigator.clipboard.writeText(text);
    } catch {
        const field = node('textarea', 'clipboard');
        field.value = text;
        document.body.append(field);
        field.select();
        try {
            if (!document.execCommand('copy')) throw new Error();
        } catch {
            return notice('复制失败，请手动选择并复制');
        } finally {
            field.remove();
        }
    }
    notice('已复制');
}
bench.addEventListener('click', event => {
    const button = event.target.closest('button[data-copy]');
    if (!button) return;
    const el = byId(button.dataset.copy);
    copy(el.value ?? el.textContent);
});

// JSON editor and tree. Values are always text nodes, even when the input contains HTML.
const source = byId('json-input');
const preview = byId('json-preview');
const indent = byId('json-indent');
const status = byId('json-status');
const locate = byId('json-locate');
const toggle = byId('json-toggle');
const maxSize = 2 * 1024 * 1024;
const example = JSON.stringify({
    project: '文档解析',
    version: '1.0',
    pages: 12,
    tables: true,
    fields: ['标题', '作者', '日期'],
    options: { language: 'zh-CN', threshold: 0.95, output: null }
}, null, 2);
let sample = false, tree = true, compact = false, expanded = true;
let parsed, jsonTimer, invalidAt, lastInput;
function renderTree(root) {
    // Limit initial DOM size even when the document has tens of thousands of records.
    let budget = 700;
    function branch(item, index, depth) {
        const collection = !!item.children;
        const line = node(collection ? 'summary' : 'div', 'tree-row');
        if (depth) {
            const name = item.key === undefined ? String(index) : JSON.parse(item.key);
            const label = item.key && (!name || /[\x00-\x1f]|^\s|\s$/.test(name)) ? item.key : name;
            line.append(node('span', 'key', label), node('span', 'separator', ': '));
        }
        if (!collection) {
            line.append(node('span', 'json-' + item.type, item.raw));
            return line;
        }
        const details = node('details', 'tree-group');
        const count = item.children.length;
        const kind = item.type === 'array' ? '[' + count + ']' : '{' + count + '}';
        line.append(node('span', 'kind', kind));
        details.append(line);
        if (!count) {
            line.classList.add('leaf');
            return line;
        }
        const list = node('div', 'tree-list');
        details.append(list);
        let cursor = 0;
        function page() {
            const stop = Math.min(cursor + 100, count);
            while (cursor < stop) {
                budget--;
                list.append(branch(item.children[cursor], cursor, depth + 1));
                cursor++;
            }
            if (cursor < count) {
                const more = node('button', 'more', '再显示 ' + Math.min(100, count - cursor) + ' 项');
                more.type = 'button';
                more.onclick = () => { more.remove(); page(); };
                list.append(more);
            }
        }
        details.open = expanded && budget > 0 && depth < 8;
        if (details.open) page();
        details.addEventListener('toggle', () => { if (details.open && !cursor) page(); });
        return details;
    }
    preview.append(branch(root, 0, 0));
}
function resultText() {
    return printJson(parsed.root, compact ? 0 : Number(indent.value));
}
function showJson() {
    if (!parsed) return;
    preview.replaceChildren();
    preview.scrollTo(0, 0);
    toggle.hidden = !tree || !parsed.root.children?.length;
    toggle.textContent = expanded ? '全部收起' : '展开预览';
    if (tree) renderTree(parsed.root);
    else {
        try { preview.append(node('pre', 'plain-json', resultText())); }
        catch (e) { preview.append(node('p', 'error', e.message)); }
    }
}
function setJsonView(showTree) {
    tree = showTree;
    byId('json-tree-tab').setAttribute('aria-pressed', String(tree));
    byId('json-text-tab').setAttribute('aria-pressed', String(!tree));
    showJson();
}
function validateJson() {
    clearTimeout(jsonTimer);
    const text = lastInput = source.value;
    const rows = lineCount;
    const bytes = new Blob([text]).size;
    byId('json-size').textContent = (sample ? '示例 · ' : '') + rows + ' 行 · ' +
        (bytes >= 1024 ? (bytes / 1024).toFixed(1) + ' KB' : bytes + ' B');
    source.setAttribute('aria-invalid', 'false');
    locate.hidden = toggle.hidden = true;
    status.className = '';
    byId('json-count').textContent = '';
    preview.replaceChildren();
    parsed = null;
    try {
        if (bytes > maxSize) throw new RangeError('输入超过 2 MB，请分段处理');
        if (/^[\t\r\n ]*$/.test(text)) {
            status.textContent = '等待输入';
            preview.append(node('div', 'empty', '输入 JSON 后自动校验并预览'));
        } else {
            parsed = parseJson(text);
            expanded = true;
            status.className = 'good';
            status.textContent = parsed.duplicates ? '有效 JSON · ' + parsed.duplicates + ' 个重复键' : '有效 JSON';
            byId('json-count').textContent = parsed.count.toLocaleString('zh-CN') + ' 个节点';
            showJson();
        }
    } catch (error) {
        parsed = null;
        const syntax = error instanceof SyntaxError;
        const position = syntax ? '第 ' + error.line + ' 行，第 ' + error.column + ' 列' : '无法预览';
        status.className = 'error';
        status.textContent = syntax ? 'JSON 格式错误' : '已暂停预览';
        invalidAt = error.offset;
        locate.hidden = !syntax;
        source.setAttribute('aria-invalid', String(syntax));
        const message = node('div', 'json-error');
        message.append(node('strong', '', position), node('p', '', error.message));
        if (syntax) {
            const from = Math.max(0, invalidAt - 42);
            const context = node('pre', 'error-context');
            context.append(text.slice(from, invalidAt), node('mark', '', text[invalidAt] || '∎'), text.slice(invalidAt + 1, invalidAt + 52));
            message.append(context);
        }
        preview.append(message);
    }
    for (const id of ['json-format', 'json-minify', 'json-copy', 'json-save']) byId(id).disabled = !parsed;
}
const gutter = byId('json-lines');
function updateGutter() {
    const height = parseFloat(getComputedStyle(source).lineHeight);
    const first = Math.floor(source.scrollTop / height);
    const n = Math.ceil(source.clientHeight / height) + 2;
    const rows = Math.min(n, Math.max(0, lineCount - first));
    gutter.textContent = Array.from({ length: rows }, (_, i) => String(first + i + 1)).join('\n');
    gutter.style.transform = 'translateY(' + -(source.scrollTop % height) + 'px)';
}
let lineCount = 1;
function refreshLines() {
    lineCount = 1;
    const text = source.value;
    for (let i = text.indexOf('\n'); i !== -1; i = text.indexOf('\n', i + 1)) lineCount++;
    gutter.parentElement.style.setProperty('--digits', String(Math.max(2, String(lineCount).length)));
    updateGutter();
}
function loadJson(text, demo = false) {
    sample = demo;
    compact = false;
    source.value = text;
    source.scrollTo(0, 0);
    refreshLines();
    validateJson();
}
function ready() {
    if (source.value !== lastInput) validateJson();
    return !!parsed;
}
function rewrite(minify) {
    if (!ready()) return;
    compact = minify;
    try {
        const text = resultText();
        if (new Blob([text]).size > maxSize) return notice('格式化结果超过 2 MB，已保留原文');
        source.value = text;
        source.scrollTo(0, 0);
        refreshLines();
        validateJson();
    } catch (e) { notice(e.message); }
}
source.addEventListener('input', () => {
    sample = compact = false;
    refreshLines();
    clearTimeout(jsonTimer);
    jsonTimer = setTimeout(validateJson, 120);
});
source.addEventListener('paste', () => { if (sample) source.select(); });
source.addEventListener('scroll', updateGutter, { passive: true });
new ResizeObserver(updateGutter).observe(source);
source.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); rewrite(false); }
});
byId('json-example').onclick = () => { loadJson(example, true); setJsonView(true); };
byId('json-clear').onclick = () => { loadJson(''); source.focus(); };
byId('json-format').onclick = () => rewrite(false);
byId('json-minify').onclick = () => rewrite(true);
indent.onchange = () => rewrite(false);
byId('json-tree-tab').onclick = () => setJsonView(true);
byId('json-text-tab').onclick = () => setJsonView(false);
toggle.onclick = () => { expanded = !expanded; showJson(); };
locate.onclick = () => {
    if (ready() || locate.hidden) return;
    source.focus();
    source.setSelectionRange(invalidAt, invalidAt + 1);
    const row = source.value.slice(0, invalidAt).split('\n').length - 1;
    source.scrollTop = row * parseFloat(getComputedStyle(source).lineHeight) - source.clientHeight / 2;
};
byId('json-copy').onclick = () => {
    if (ready()) {
        try { copy(resultText()); } catch (e) { notice(e.message); }
    }
};
byId('json-save').onclick = () => {
    if (!ready()) return;
    try {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(new Blob([resultText()], { type: 'application/json' }));
        link.download = 'data.json';
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 2000);
    } catch (e) { notice(e.message); }
};
async function importJson(file) {
    if (!file) return;
    if (file.size > maxSize) return notice('请选择不超过 2 MB 的文件');
    try { loadJson(await file.text()); } catch { notice('文件读取失败'); }
}
byId('json-upload').onclick = () => byId('json-file').click();
byId('json-file').onchange = event => {
    importJson(event.target.files[0]);
    event.target.value = '';
};
const drop = byId('json-source');
drop.ondragover = event => {
    if (!event.dataTransfer.types.includes('Files')) return;
    event.preventDefault();
    drop.classList.add('dropping');
};
drop.ondragleave = () => drop.classList.remove('dropping');
drop.ondrop = event => {
    if (!event.dataTransfer.files.length) return;
    event.preventDefault();
    drop.classList.remove('dropping');
    importJson(event.dataTransfer.files[0]);
};

// Time conversions do not depend on the host computer's timezone unless requested.
const stamp = byId('stamp-input');
const units = byId('stamp-unit');
const dateInput = byId('date-input');
const zone = byId('time-zone');
const timeStatus = byId('time-status');
const timeError = byId('time-error');
const labels = { s: '秒', ms: '毫秒', us: '微秒', ns: '纳秒' };
let lastNs, clockTimer;
function resetTime() {
    lastNs = undefined;
    timeError.textContent = timeStatus.textContent = '';
    byId('time-values').hidden = true;
}
function convertTime(from) {
    timeError.textContent = '';
    try {
        let ns, label = '';
        if (from === 'stamp') {
            const read = readStamp(stamp.value, units.value);
            ns = read.ns;
            label = (units.value === 'auto' ? '已识别为' : '输入单位为') + labels[read.unit];
        } else if (from === 'date') {
            ns = readDate(dateInput.value, zone.value);
        } else {
            ns = lastNs;
        }
        const result = timeValues(ns, zone.value);
        lastNs = ns;
        dateInput.value = result.time;
        if (from === 'date') {
            // Pick a unit that preserves the entire fractional part of the new input.
            units.value = ns % 1000000000n === 0n ? 's' : ns % 1000000n === 0n ? 'ms' : ns % 1000n === 0n ? 'us' : 'ns';
            stamp.value = result[units.value];
        }
        for (const [k, value] of Object.entries(result)) byId('out-' + k).textContent = value;
        byId('time-values').hidden = false;
        timeStatus.textContent = label;
    } catch (e) {
        resetTime();
        timeError.textContent = e.message;
    }
}
function useNow() {
    units.value = 'auto';
    stamp.value = String(Math.floor(Date.now() / 1000));
    convertTime('stamp');
}
function tick() {
    byId('now-stamp').textContent = String(Math.floor(Date.now() / 1000));
}
byId('now-use').onclick = useNow;
byId('stamp-form').onsubmit = e => { e.preventDefault(); convertTime('stamp'); };
byId('date-form').onsubmit = e => { e.preventDefault(); convertTime('date'); };
stamp.oninput = dateInput.oninput = resetTime;
units.onchange = () => { if (stamp.value.trim()) convertTime('stamp'); };
zone.onchange = () => { if (lastNs !== undefined) convertTime('zone'); };
zone.querySelector('[value="local"]').textContent += ' (' + Intl.DateTimeFormat().resolvedOptions().timeZone + ')';

// IP is the sole network-backed tool. Only an explicit submit or self-query starts a request.
const address = byId('ip-input');
const ipStatus = byId('ip-status');
const ipError = byId('ip-error');
const ipEmpty = byId('ip-empty');
const ipResults = byId('ip-values');
let activeLookup;
function resetIP() {
    activeLookup?.abort();
    activeLookup = null;
    ipStatus.textContent = ipError.textContent = '';
    ipResults.replaceChildren();
    ipResults.hidden = true;
    ipEmpty.hidden = false;
    ipResults.removeAttribute('aria-busy');
}
function showIP(info, data) {
    const place = data?.location || {};
    const org = data?.isp || {};
    let country = place.country;
    if (/^[a-z]{2}$/i.test(place.country_code) && Intl.DisplayNames) {
        country = new Intl.DisplayNames(['zh-CN'], { type: 'region' }).of(place.country_code.toUpperCase());
    }
    const location = [...new Set([country, place.state, place.city].filter(Boolean))].join(' · ');
    const lines = [['IP 地址', info.ip], ['地址类型', info.version + ' · ' + (info.scope || '公网地址')]];
    if (info.scope) lines.push(['归属地', '本地识别，无公网归属地']);
    else lines.push(['归属地', location], ['运营商', org.isp || org.org], ['网络编号', org.asn], ['时区', place.timezone]);
    for (const [title, value] of lines) {
        const row = node('div');
        const field = node('dd', title === 'IP 地址' ? 'mono' : '', value || '暂无数据');
        row.append(node('dt', '', title), field);
        if (title === 'IP 地址') {
            field.id = 'ip-value';
            const button = document.querySelector('[data-copy="now-stamp"]').cloneNode(true);
            button.dataset.copy = 'ip-value';
            button.title = '复制 IP 地址';
            button.setAttribute('aria-label', button.title);
            row.append(button);
        }
        ipResults.append(row);
    }
    ipEmpty.hidden = true;
    ipResults.hidden = false;
    ipStatus.textContent = info.scope ? '未发送请求' : '来自 IPQuery';
}
async function lookup(self) {
    resetIP();
    let target;
    if (!self) {
        try { target = parseIP(address.value); }
        catch (e) { ipError.textContent = e.message; return; }
        if (target.scope) return showIP(target);
    } else {
        address.value = '';
    }
    const controller = new AbortController();
    activeLookup = controller;
    const timer = setTimeout(() => controller.abort(), 8500);
    ipStatus.textContent = '正在查询…';
    ipResults.setAttribute('aria-busy', 'true');
    ipEmpty.hidden = true;
    try {
        const url = 'https://api.ipquery.io/' + (target?.ip || '') + '?format=json';
        const request = () => fetch(url, {
            signal: controller.signal, referrerPolicy: 'no-referrer', credentials: 'omit',
            cache: 'no-store', redirect: 'error', headers: { Accept: 'application/json' }
        });
        // Retry one dropped connection or transient server error within the same timeout.
        let response = await request().catch(() => null);
        if (!response || response.status >= 500) {
            await new Promise(resolve => setTimeout(resolve, 350));
            if (controller.signal.aborted) throw new Error('aborted');
            response = await request();
        }
        if (!response.ok) throw new Error(String(response.status));
        const data = await response.json();
        if (controller !== activeLookup) return;
        const info = parseIP(data.ip);
        if (info.scope || (target && info.ip !== target.ip)) throw new Error('mismatch');
        showIP(info, data);
    } catch (e) {
        if (controller !== activeLookup) return;
        ipEmpty.hidden = false;
        ipStatus.textContent = '';
        ipError.textContent = controller.signal.aborted ? '查询超时，请稍后重试' :
            e.message === '429' ? '查询过于频繁，请稍后重试' : '暂时无法获取 IP 信息，请检查网络后重试';
    } finally {
        clearTimeout(timer);
        if (activeLookup === controller) {
            activeLookup = null;
            ipResults.removeAttribute('aria-busy');
        }
    }
}
byId('ip-form').onsubmit = e => { e.preventDefault(); lookup(false); };
byId('ip-self').onclick = () => lookup(true);
address.oninput = resetIP;

// URL component / UTF-8 Base64.
const codecInput = byId('codec-input'), codecOutput = byId('codec-output');
const mode = byId('codec-mode'), codecStatus = byId('codec-status'), swap = byId('codec-swap');
function resetCodec() {
    codecOutput.value = codecStatus.textContent = '';
    codecStatus.classList.remove('error');
    swap.disabled = true;
}
function convert(decode) {
    resetCodec();
    try {
        if (!codecInput.value) throw new Error('请先输入文本');
        if (codecInput.value.length > maxSize) throw new Error('输入过长，请分段处理');
        codecOutput.value = convertText(codecInput.value, mode.value, decode);
        codecStatus.textContent = decode ? '已解码' : '已编码';
        swap.disabled = false;
    } catch (e) {
        codecStatus.classList.add('error');
        codecStatus.textContent = e.message;
    }
}
byId('codec-encode').onclick = () => convert(false);
byId('codec-decode').onclick = () => convert(true);
byId('codec-clear').onclick = () => { codecInput.value = ''; resetCodec(); codecInput.focus(); };
swap.onclick = () => { codecInput.value = codecOutput.value; resetCodec(); codecInput.focus(); };
mode.onchange = codecInput.oninput = resetCodec;

// Line diff. Both inputs stay local and are only compared on demand.
const before = byId('before'), after = byId('after');
const diff = byId('diff-result'), diffStatus = byId('diff-status'), trim = byId('diff-trim');
function resetDiff() {
    diffStatus.textContent = '';
    diffStatus.classList.remove('error');
    diff.replaceChildren();
    diff.hidden = true;
}
function compare() {
    resetDiff();
    try {
        if (!before.value && !after.value) throw new Error('请先输入要比较的文本');
        if (before.value.length + after.value.length > maxSize ||
            [before, after].some(el => el.value.split('\n').length > 10000)) throw new Error('文本过长，请分段对比');
        const rows = compareLines(before.value, after.value, trim.checked);
        const added = rows.filter(x => x.type === 'add').length;
        const removed = rows.filter(x => x.type === 'remove').length;
        if (!added && !removed) {
            diffStatus.textContent = trim.checked ? '忽略行首尾空格后相同' : '两段文本相同';
            return;
        }
        diffStatus.textContent = '新增 ' + added + ' 行，删除 ' + removed + ' 行';
        const content = document.createDocumentFragment();
        for (const row of rows) {
            const line = node('div', 'diff-line ' + row.type);
            line.append(node('span', '', row.left || ''), node('span', '', row.right || ''),
                node('span', '', row.type === 'remove' ? '−' : row.type === 'add' ? '+' : ''), node('span', '', row.text));
            content.append(line);
        }
        diff.append(content);
        diff.hidden = false;
        diff.scrollTop = 0;
    } catch (e) {
        diffStatus.classList.add('error');
        diffStatus.textContent = e.message;
    }
}
before.oninput = after.oninput = resetDiff;
trim.onchange = () => { if (diffStatus.textContent) compare(); };
byId('diff-run').onclick = () => {
    compare();
    // Keep the controls on screen when the comparison starts below the fold.
    if (!diff.hidden && diff.getBoundingClientRect().top > window.innerHeight - 96) {
        diff.scrollIntoView({ block: 'end', behavior: 'instant' });
    }
};
for (const button of bench.querySelectorAll('[data-clear]')) button.onclick = () => {
    const field = byId(button.dataset.clear);
    field.value = '';
    field.focus();
    resetDiff();
};

// The PDF preview uses the same grip in a slot, leaving one set of resize controls to maintain.
const desktop = matchMedia('(min-width: 993px)');
function resizableColumns(container, host) {
    const grip = node('div', 'column-grip');
    grip.setAttribute('role', 'separator');
    grip.setAttribute('aria-orientation', 'vertical');
    grip.setAttribute('aria-label', '调整左右栏宽度');
    grip.title = '拖动调整宽度，双击恢复等宽';
    grip.tabIndex = 0;
    grip.hidden = true;
    if (host) {
        grip.slot = 'divider';
        host.append(grip);
    } else {
        container.children[1].before(grip);
    }
    const gap = 20;
    const minimum = container.id === 'panel-json' ? 410 : 360;
    let preferred = 50, actual = 50, limit = 50;
    let pointer = null;
    function layout() {
        const width = container.clientWidth - gap;
        const on = desktop.matches && width > 2 * minimum;
        grip.hidden = !on;
        if (!on) {
            container.style.removeProperty('grid-template-columns');
            container.style.removeProperty('column-gap');
            return;
        }
        limit = Math.max(22, Math.ceil(100 * minimum / width));
        actual = Math.max(limit, Math.min(100 - limit, preferred));
        container.style.columnGap = '0';
        container.style.gridTemplateColumns = `minmax(0, ${actual}fr) ${gap}px minmax(0, ${100 - actual}fr)`;
        grip.setAttribute('aria-valuemin', limit);
        grip.setAttribute('aria-valuemax', 100 - limit);
        grip.setAttribute('aria-valuenow', actual);
        grip.setAttribute('aria-valuetext', '左栏 ' + actual + '%，右栏 ' + (100 - actual) + '%');
    }
    function change(value) {
        preferred = Math.max(limit, Math.min(100 - limit, value));
        layout();
    }
    grip.onpointerdown = event => {
        if (event.button !== 0 || !event.isPrimary) return;
        pointer = event.pointerId;
        grip.setPointerCapture(pointer);
    };
    grip.onpointermove = event => {
        if (event.pointerId !== pointer) return;
        const box = container.getBoundingClientRect();
        change(Math.round(100 * (event.clientX - box.left - gap / 2) / (box.width - gap)));
    };
    grip.onlostpointercapture = grip.onpointercancel = () => { pointer = null; };
    grip.ondblclick = () => change(50);
    grip.onkeydown = event => {
        const keys = { ArrowLeft: actual - 2, ArrowRight: actual + 2, Home: limit, End: 100 - limit, Enter: 50 };
        if (!Object.hasOwn(keys, event.key)) return;
        event.preventDefault();
        change(keys[event.key]);
    };
    new ResizeObserver(layout).observe(container);
    desktop.addEventListener('change', layout);
    layout();
}
for (const container of bench.querySelectorAll('#panel-json, #panel-codec, #panel-diff .duo')) {
    resizableColumns(container);
}


// Only the selected tool's name goes in the address bar.
const directory = byId('tool-directory');
const tabs = Array.from(directory.querySelectorAll('[role="tab"]'));
const chooser = byId('tool-chooser');
const switcher = byId('tool-switch');
const activeTab = () => tabs.find(tab => tab.hash === location.hash) || tabs[0];

function positionSwitcher() {
    const current = activeTab();
    const host = byId(current.getAttribute('aria-controls')).querySelector('[data-file-tool][data-ready]');
    const target = host || byId('tool-bar');
    if (switcher.parentNode !== target) {
        const focused = document.activeElement === switcher;
        target.append(switcher);
        if (focused) switcher.focus({ preventScroll: true });
    }
    byId('active-tool').replaceChildren(current.querySelector('svg').cloneNode(true), current.textContent.trim());
    switcher.setAttribute('aria-label', '切换工具，当前为' + current.textContent.trim());
}
function placeMenu() {
    if (!chooser.open || !desktop.matches) return;
    const trigger = switcher.getBoundingClientRect();
    const x = Math.max(12, Math.min(trigger.left, innerWidth - chooser.offsetWidth - 12));
    const y = Math.max(12, Math.min(trigger.bottom + 6, innerHeight - chooser.offsetHeight - 12));
    chooser.style.setProperty('--menu-left', x + 'px');
    chooser.style.setProperty('--menu-top', y + 'px');
}
window.addEventListener('resize', placeMenu);
desktop.addEventListener('change', () => { if (chooser.open) chooser.close(); });
switcher.onclick = () => {
    chooser.showModal();
    placeMenu();
    switcher.setAttribute('aria-expanded', 'true');
    activeTab().focus();
};
byId('close-chooser').onclick = () => chooser.close();
chooser.addEventListener('close', () => switcher.setAttribute('aria-expanded', 'false'));
chooser.addEventListener('click', event => {
    if (event.target !== chooser) return;
    const r = chooser.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right ||
        event.clientY < r.top || event.clientY > r.bottom) chooser.close();
});
directory.addEventListener('click', event => {
    const tab = event.target.closest('[role="tab"]');
    if (!tab || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    if (chooser.open) chooser.close();
    if (tab !== activeTab()) window.scrollTo({ top: 0, behavior: 'instant' });
});
// Keep file processing code, PDF libraries and recognition models off the initial page.
async function showFileTool(host) {
    if (!host || host.dataset.loading || host.dataset.ready) return;
    host.dataset.loading = '1';
    const key = host.dataset.fileTool;
    try {
        const module = key === 'ocr'
            ? await import('/libs/workbench/v1/reader.js?v=2')
            : await import('/libs/workbench/v1/files.js?v=2');
        module.mount(host, key);
        if (key === 'ocr') resizableColumns(host.shadowRoot.getElementById('desk'), host);
        host.dataset.ready = '1';
        if (!host.closest('[hidden]')) positionSwitcher();
    } catch {
        const retry = node('button', 'outline', '工具加载失败，点击重试');
        retry.type = 'button';
        retry.onclick = () => showFileTool(host);
        (host.shadowRoot || host).replaceChildren(retry);
    } finally {
        delete host.dataset.loading;
    }
}

let timeInitialized = false;
function selectTool() {
    if (chooser.open) chooser.close();
    const current = activeTab();
    for (const tab of tabs) {
        const active = tab === current;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        byId(tab.getAttribute('aria-controls')).hidden = !active;
    }
    positionSwitcher();
    showFileTool(byId(current.getAttribute('aria-controls')).querySelector('[data-file-tool]'));
    if (current.hash !== '#ip' && activeLookup) resetIP();
    clearInterval(clockTimer);
    if (current.hash === '#time') {
        tick();
        clockTimer = setInterval(tick, 1000);
        if (!timeInitialized) { useNow(); timeInitialized = true; }
    }
    if (current.hash === '#json') updateGutter();
}
directory.onkeydown = e => {
    const i = tabs.indexOf(e.target);
    if (i < 0 || e.altKey || e.ctrlKey || e.metaKey) return;
    const prev = (i + tabs.length - 1) % tabs.length;
    const next = (i + 1) % tabs.length;
    const keys = { Home: 0, End: tabs.length - 1, ArrowLeft: prev, ArrowRight: next, ArrowUp: prev, ArrowDown: next };
    if (desktop.matches) {
        const groups = Array.from(directory.children);
        const group = e.target.closest('.tool-group');
        const groupIndex = groups.indexOf(group);
        const column = Array.from(group.querySelectorAll('[role="tab"]'));
        const row = column.indexOf(e.target);
        const adjacent = offset => {
            const other = groups[(groupIndex + offset + groups.length) % groups.length].querySelectorAll('[role="tab"]');
            return tabs.indexOf(other[Math.min(row, other.length - 1)]);
        };
        keys.ArrowUp = tabs.indexOf(column[(row + column.length - 1) % column.length]);
        keys.ArrowDown = tabs.indexOf(column[(row + 1) % column.length]);
        keys.ArrowLeft = adjacent(-1);
        keys.ArrowRight = adjacent(1);
    }
    if (e.key === ' ') {
        e.preventDefault();
        tabs[i].click();
        return;
    }
    if (!Object.hasOwn(keys, e.key)) return;
    e.preventDefault();
    tabs[keys[e.key]].focus();
};
// A drop outside a target must not navigate away from work in progress.
for (const type of ['dragover', 'drop']) {
    document.addEventListener(type, event => {
        if (event.dataTransfer?.types.includes('Files')) event.preventDefault();
    });
}
window.addEventListener('hashchange', selectTool);
loadJson(example, true);
selectTool();

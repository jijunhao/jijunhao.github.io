const shortcuts = [
    ['json', 'JSON 解析', 'json格式化 json校验 json验证 json压缩 json预览 json可视化'],
    ['time', '时间戳转换', '时间转换 日期转换 时间戳转换器 timestamp unix'],
    ['ip', 'IP 查询', 'ip地址查询 公网ip ip归属地 ipv4 ipv6'],
    ['codec', '编解码', '编码 解码 url编码 url解码 base64'],
    ['diff', '文本对比', '文本比较 差异对比 文本差异 diff'],
    ['pdf', 'PDF 压缩', '压缩pdf pdf瘦身 pdf文件压缩 压缩文件 减小pdf 缩小pdf'],
    ['merge', 'PDF 合并与提取', '合并pdf pdf合并 pdf拆分 拆分pdf pdf分割 pdf提取页面 pdf重排 页面提取 提取pdf页面'],
    ['album', '图片转 PDF', '图片合成pdf 图片转pdf 照片转pdf jpg转pdf jpeg转pdf png转pdf webp转pdf'],
    ['image', '图片转换', '图片格式转换 图片压缩 图片缩放 压缩图片 jpg png webp jpeg 格式互转 图片转jpg 图片转png 图片转webp jpg转png png转jpg webp转jpg jpg转webp webp转png png转webp jpeg转png png转jpeg'],
    ['ocr', '文字识别', 'ocr pp-ocrv6 paddleocr paddleocrv6 图片文字识别 图片转文字 识别文字 提取文字 文字提取 图片识别 pdf文字提取 pdf转文字 pdf转图片 pdf转图 pdf转png 导出png pdf图片导出 扫描件识别 扫描件转文字 识别图片']
];

// Prefer standalone English words but allow prefixes such as Git in GitHub.
function bestMatch(text, term) {
    const at = text.indexOf(term);
    if (at < 0) return null;
    if (!/^[a-z0-9]+$/.test(term)) return { at, weight: 3 };
    let best = null;
    for (let i = at; i >= 0; i = text.indexOf(term, i + term.length)) {
        const left = /[a-z0-9]/.test(text[i - 1] || '');
        const right = /[a-z0-9]/.test(text[i + term.length] || '');
        if (!left && !right) return { at: i, weight: 3 };
        if (!left && term.length > 2) best ||= { at: i, weight: 2 };
    }
    return best;
}

export function rank(post, words) {
    let score = post.heading === words.join(' ') ? 100 : 0;
    let excerpt;
    for (const word of words) {
        const title = bestMatch(post.heading, word);
        const match = bestMatch(post.text, word);
        if (!title && !match) return null;
        if (title) score += 10 + title.weight;
        else score += match.weight;
        if (match && (!excerpt || match.weight > excerpt.weight)) excerpt = { ...match, word };
    }
    return { ...post, score, excerpt };
}

export function matchTools(words) {
    if (!words.length) return [];
    // Word order matters when searching for a conversion, e.g. PDF 转 图片.
    const phrase = words.join('');
    const exact = [], partial = [];
    for (const tool of shortcuts) {
        const [, name, aliases] = tool;
        const labels = [name.replace(/\s+/g, '').toLowerCase(), ...aliases.split(' ')];
        if (labels.includes(phrase)) exact.push(tool);
        else if (words.every(word => labels.some(label => bestMatch(label, word)))) partial.push(tool);
    }
    return exact.length ? exact : partial;
}

if (typeof document !== 'undefined') setupSearch();

function setupSearch() {
    const dialog = document.getElementById('searchModal');
    const input = document.getElementById('searchInput');
    const result = document.getElementById('searchResult');
    const display = value => Number(window.targetEncoding) === 1 && window.Traditionalized ? window.Traditionalized(value) : value;
    const terms = () => (window.Simplized?.(input.value.trim()) ?? input.value.trim()).toLowerCase().split(/\s+/).filter(Boolean);
    let posts;
    let pending;

    for (const trigger of document.querySelectorAll('a[href="#searchModal"]')) {
        trigger.addEventListener('click', event => {
            event.preventDefault();
            dialog.showModal();
            input.focus();
            result.scrollTop = 0;
        });
    }
    dialog.querySelector('.modal-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });

    // Fetch only after the first nonempty query. Tool links work even if this fails.
    async function loadIndex() {
        const response = await fetch(input.dataset.index);
        if (!response.ok) throw new Error('Search index unavailable');
        const xml = new DOMParser().parseFromString(await response.text(), 'application/xml');
        if (xml.querySelector('parsererror')) throw new Error('Invalid search index');
        return Array.from(xml.querySelectorAll('entry'), entry => {
            const title = entry.querySelector('title').textContent.trim();
            const url = new URL(entry.querySelector('url').textContent.trim(), location.origin);
            const content = entry.querySelector('content').textContent;
            return { title, url, content, heading: title.toLowerCase(), text: content.toLowerCase() };
        }).filter(post => post.url.origin === location.origin);
    }

    function add(list, href, title) {
        const row = document.createElement('li');
        const link = document.createElement('a');
        link.href = href;
        link.className = 'search-result-title';
        link.textContent = display(title);
        row.append(link);
        list.append(row);
        return row;
    }

    function section(title) {
        if (title) {
            const label = document.createElement('h3');
            label.textContent = display(title);
            result.append(label);
        }
        const list = document.createElement('ul');
        list.className = 'search-result-list';
        result.append(list);
        return list;
    }

    // The index may arrive after a tool link has already received keyboard focus.
    // Keep those links mounted and replace only the loading message.
    const status = document.createElement('p');
    function renderArticles(message = '') {
        status.remove();
        const words = terms();
        if (!words.length) return;
        const hasTools = !!result.querySelector('a');
        if (message) {
            status.textContent = display(message);
            result.append(status);
            return;
        }
        const hits = posts.map(post => rank(post, words)).filter(Boolean).sort((a, b) => b.score - a.score);
        if (!hits.length) {
            if (!hasTools) result.textContent = display('没有找到相关文章或工具');
            return;
        }
        const list = section(hasTools ? '相关文章' : '');
        for (const { url, title, content, excerpt } of hits) {
            const row = add(list, url.href, title);
            const desc = document.createElement('p');
            desc.className = 'search-result';
            if (excerpt) {
                const { at, word } = excerpt;
                const end = at + word.length;
                const mark = document.createElement('em');
                mark.className = 'search-keyword';
                mark.textContent = display(content.slice(at, end));
                const start = Math.max(0, at - 20);
                const stop = end + 72;
                desc.append(start ? '…' : '', display(content.slice(start, at)), mark,
                    display(content.slice(end, stop)), stop < content.length ? '…' : '');
            } else {
                desc.textContent = display(content.slice(0, 92)) + (content.length > 92 ? '…' : '');
            }
            row.append(desc);
        }
    }

    function refresh() {
        result.replaceChildren();
        result.scrollTop = 0;
        const words = terms();
        if (!words.length) return;
        const tools = matchTools(words);
        if (tools.length) {
            const list = section('常用工具');
            for (const [key, name] of tools) add(list, '/tools/#' + key, name);
        }
        if (posts) return renderArticles();
        renderArticles('正在搜索…');
        if (pending) return;
        result.setAttribute('aria-busy', 'true');
        pending = loadIndex().then(data => {
            posts = data;
            renderArticles();
        }).catch(() => renderArticles('文章索引加载失败，请重新输入以重试。')).finally(() => {
            pending = null;
            result.removeAttribute('aria-busy');
        });
    }
    input.addEventListener('input', refresh);
    dialog.addEventListener('keydown', async event => {
        if (event.isComposing || event.keyCode === 229) return;
        if (event.key === 'Escape') {
            event.preventDefault();
            dialog.close();
            return;
        }
        const fromInput = event.target === input;
        if (!fromInput && !result.contains(event.target)) return;
        if (fromInput && event.key === 'Enter') {
            event.preventDefault();
            const query = input.value;
            if (pending && !result.querySelector('a')) await pending;
            if (dialog.open && query === input.value && document.activeElement === input) {
                result.querySelector('a')?.click();
            }
        } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            const links = [...result.querySelectorAll('a')];
            if (!links.length) return;
            event.preventDefault();
            const current = links.indexOf(event.target);
            const next = event.key === 'ArrowDown' ? current + 1 : current - 1;
            if (next < 0) input.focus();
            else links[Math.min(next, links.length - 1)].focus();
        }
    });
    // Tool links can change only the hash when searching from the workbench.
    result.addEventListener('click', event => {
        const link = event.target.closest('a');
        if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        dialog.close();
        if (link.pathname === '/tools/' && location.pathname === link.pathname) {
            document.getElementById('tab-' + link.hash.slice(1))?.focus();
            window.scrollTo(0, 0);
        }
    });
}

// Do not download or parse the full blog index until someone uses blog search.
(() => {
    const input = document.getElementById('searchInput');
    const result = document.getElementById('searchResult');
    const dialog = document.getElementById('searchModal');
    for (const trigger of document.querySelectorAll('a[href="#searchModal"]')) {
        trigger.addEventListener('click', event => {
            event.preventDefault();
            dialog.showModal();
            input.focus();
        });
    }
    dialog.querySelector('.modal-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;
        const { left, right, top, bottom } = dialog.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
            dialog.close();
        }
    });
    dialog.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            event.preventDefault();
            dialog.close();
        }
    });
    let index;

    async function loadIndex() {
        const response = await fetch(input.dataset.index);
        if (!response.ok) throw new Error('Search index unavailable');
        const xml = new DOMParser().parseFromString(await response.text(), 'application/xml');
        if (xml.querySelector('parsererror')) throw new Error('Invalid search index');
        return Array.from(xml.querySelectorAll('entry'), entry => {
            const title = entry.querySelector('title').textContent.trim();
            const url = new URL(entry.querySelector('url').textContent.trim(), location.origin);
            const content = entry.querySelector('content').textContent
                .replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
            return { title, url, content, text: (title + ' ' + content).toLowerCase() };
        });
    }

    function showResults(posts) {
        const query = input.value.trim().toLowerCase();
        result.replaceChildren();
        if (!query) return;
        const terms = query.split(/\s+/);
        const list = document.createElement('ul');
        list.className = 'search-result-list';
        for (const post of posts) {
            if (post.url.origin !== location.origin || !terms.every(term => post.text.includes(term))) continue;
            const row = document.createElement('li');
            const link = document.createElement('a');
            link.href = post.url.href;
            link.className = 'search-result-title';
            link.textContent = post.title;
            row.append(link);
            const at = post.content.toLowerCase().indexOf(terms[0]);
            const desc = document.createElement('p');
            desc.className = 'search-result';
            if (at >= 0) {
                const end = at + terms[0].length;
                const keyword = document.createElement('em');
                keyword.className = 'search-keyword';
                keyword.textContent = post.content.slice(at, end);
                desc.append(post.content.slice(Math.max(0, at - 20), at), keyword,
                    post.content.slice(end, end + 80));
            } else {
                desc.textContent = post.content.slice(0, 100);
            }
            row.append(desc);
            list.append(row);
        }
        result.append(list.children.length ? list : '没有找到相关文章');
    }

    input.addEventListener('input', () => {
        if (!input.value.trim()) {
            result.replaceChildren();
        } else if (index) {
            showResults(index);
        } else if (!result.hasAttribute('aria-busy')) {
            result.setAttribute('aria-busy', 'true');
            result.textContent = '正在搜索…';
            loadIndex().then(posts => {
                index = posts;
                showResults(posts);
            }).catch(() => {
                result.textContent = input.value.trim() ? '搜索索引加载失败，请重新输入以重试。' : '';
            }).finally(() => result.removeAttribute('aria-busy'));
        }
    });
})();

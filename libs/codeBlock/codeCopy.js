$(function () {
    for (const area of document.querySelectorAll('#articleContent .code-area')) {
        const code = area.querySelector('pre code');
        if (!code) continue;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'fas fa-copy code_copy';
        button.title = '复制代码';
        button.setAttribute('aria-label', button.title);
        button.addEventListener('click', () => copyArticleText(button, code.textContent));
        area.prepend(button);
    }
});

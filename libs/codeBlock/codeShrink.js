$(function () {
    document.querySelectorAll('#articleContent .code-area').forEach((area, i) => {
        const pre = area.querySelector('pre');
        if (!pre?.querySelector('code')) return;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'fas fa-angle-up code-expand';
        pre.id ||= 'post-code-' + i;
        button.setAttribute('aria-controls', pre.id);
        function setOpen(open) {
            area.classList.toggle('code-closed', !open);
            button.title = open ? '收起代码' : '展开代码';
            button.setAttribute('aria-label', button.title);
            button.setAttribute('aria-expanded', String(open));
            pre.setAttribute('aria-hidden', String(!open));
            pre.tabIndex = open ? 0 : -1;
        }
        setOpen(true);
        button.addEventListener('click', () => setOpen(area.classList.contains('code-closed')));
        area.prepend(button);
    });
});

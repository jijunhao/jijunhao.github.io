(() => {
    const root = document.getElementById('web-start');
    const form = root.querySelector('form');
    const picker = form.querySelector('select');
    const query = form.querySelector('input');
    const apps = root.querySelector('details');
    const tabs = Array.from(apps.querySelectorAll('[role="tab"]'));

    function selectEngine() {
        const current = picker.selectedOptions[0];
        form.action = current.dataset.url;
        query.name = current.dataset.param;
        query.placeholder = '在 ' + current.label + ' 上搜索';
        root.querySelectorAll('[data-brand]').forEach(logo => {
            logo.hidden = logo.dataset.brand !== current.value;
        });
    }

    picker.addEventListener('change', selectEngine);
    form.addEventListener('submit', event => {
        query.value = query.value.trim();
        if (!query.value) {
            event.preventDefault();
            query.focus();
        }
    });
    form.querySelector('.search-clear').addEventListener('click', () => {
        query.value = '';
        query.focus();
    });

    function selectTab(current) {
        for (const tab of tabs) {
            const selected = tab === current;
            tab.setAttribute('aria-selected', String(selected));
            tab.tabIndex = selected ? 0 : -1;
            document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
        }
    }

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => selectTab(tab));
        tab.addEventListener('keydown', event => {
            const next = {
                ArrowRight: (index + 1) % tabs.length,
                ArrowLeft: (index + tabs.length - 1) % tabs.length,
                Home: 0,
                End: tabs.length - 1
            }[event.key];
            if (next === undefined) return;
            event.preventDefault();
            selectTab(tabs[next]);
            tabs[next].focus();
        });
    });
    apps.addEventListener('keydown', event => {
        if (event.key === 'Escape' && apps.open) {
            apps.open = false;
            apps.querySelector('summary').focus();
        }
    });

    // A new visit always starts in search-only mode, even after form restoration.
    window.addEventListener('pageshow', () => {
        picker.value = 'google';
        selectEngine();
        apps.open = false;
        selectTab(tabs[0]);
        if (document.activeElement === document.body && matchMedia('(pointer: fine)').matches) {
            query.focus({ preventScroll: true });
        }
    });
})();

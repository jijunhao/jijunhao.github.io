async function copyArticleText(button, text) {
    const parent = button.parentElement;
    let notice = parent.querySelector('.codecopy_notice');
    if (!notice) {
        notice = document.createElement('span');
        notice.className = 'codecopy_notice';
        notice.setAttribute('role', 'status');
        parent.append(notice);
    }
    let success = false;
    try {
        await navigator.clipboard.writeText(text);
        success = true;
    } catch {
        // Select outside the article so its copyright listener never alters code.
        const field = document.createElement('textarea');
        field.className = 'copy-fallback';
        field.value = text;
        field.readOnly = true;
        document.body.append(field);
        try {
            field.select();
            success = document.execCommand('copy') === true;
        } catch {
            success = false;
        } finally {
            field.remove();
            button.focus({ preventScroll: true });
        }
    }
    clearTimeout(notice.timer);
    notice.textContent = success ? '复制成功' : '复制失败，请手动复制';
    notice.timer = setTimeout(() => { notice.textContent = ''; }, 1800);
}

function setupArticleSharing() {
    const share = document.querySelector('#article-share .social-share');
    if (!share) return;
    const labels = { wechat: '微信', qq: 'QQ', qzone: 'QQ 空间', weibo: '微博',
        douban: '豆瓣', twitter: 'X', facebook: 'Facebook', linkedin: 'LinkedIn' };
    for (const [site, name] of Object.entries(labels)) {
        const link = share.querySelector('.icon-' + site);
        if (!link) continue;
        link.title = '分享到' + name;
        link.setAttribute('aria-label', link.title);
        if (site === 'wechat') {
            link.addEventListener('keydown', event => {
                if (event.key === 'Escape') link.blur();
            });
        } else {
            if (link.protocol === 'http:') link.protocol = 'https:';
            link.rel = 'noopener noreferrer';
        }
    }
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'social-share-icon copy-link';
    button.title = '复制文章链接';
    button.setAttribute('aria-label', button.title);
    const icon = document.createElement('i');
    icon.className = 'fas fa-link';
    icon.setAttribute('aria-hidden', 'true');
    button.append(icon);
    button.addEventListener('click', () => copyArticleText(button, location.origin + location.pathname));
    share.prepend(button);
}

function markWideEquations() {
    const formulas = document.querySelectorAll('#articleContent .katex-display');
    if (!formulas.length) return;
    function update(el) {
        const extra = el.scrollWidth - el.clientWidth;
        el.classList.toggle('more-left', el.scrollLeft > 1);
        el.classList.toggle('more-right', extra - el.scrollLeft > 1);
        if (extra > 1) el.tabIndex = 0;
        else el.removeAttribute('tabindex');
    }
    const observer = window.ResizeObserver && new ResizeObserver(entries => {
        for (const { target } of entries) update(target);
    });
    for (const el of formulas) {
        observer?.observe(el);
        el.addEventListener('scroll', () => update(el), { passive: true });
    }
    document.fonts.ready.then(() => formulas.forEach(update));
}

$(function () {
    /**
     * 添加文章卡片hover效果.
     */
    let articleCardHover = function () {
        let animateClass = 'animated pulse';
        $('article .article').hover(function () {
            $(this).addClass(animateClass);
        }, function () {
            $(this).removeClass(animateClass);
        });
    };
    articleCardHover();

    const mobile = window.matchMedia('(max-width: 992px)');

    /*菜单切换*/
    const drawer = document.getElementById('mobile-nav');
    const trigger = document.querySelector('[aria-controls="mobile-nav"]');
    const navigation = M.Sidenav.init(drawer, {
        onOpenStart() {
            drawer.inert = false;
            trigger.setAttribute('aria-expanded', 'true');
        },
        onOpenEnd() { drawer.querySelector('a')?.focus({ preventScroll: true }); },
        onCloseStart() {
            drawer.inert = true;
            trigger.setAttribute('aria-expanded', 'false');
            trigger.focus({ preventScroll: true });
        }
    });
    document.addEventListener('keydown', event => {
        if (navigation.isOpen && event.key === 'Escape') navigation.close();
    });
    mobile.addEventListener('change', () => navigation.close());

    /* 修复文章卡片 div 的宽度. */
    let fixPostCardWidth = function (srcId, targetId) {
        let srcDiv = $('#' + srcId);
        if (srcDiv.length === 0) {
            return;
        }

        let w = srcDiv.width();
        if (w >= 450) {
            w = w + 21;
        } else if (w >= 350 && w < 450) {
            w = w + 18;
        } else if (w >= 300 && w < 350) {
            w = w + 16;
        } else {
            w = w + 14;
        }
        $('#' + targetId).width(w);
    };

    /**
     * 修复footer部分的位置，使得在内容比较少时，footer也会在底部.
     */
    let fixFooterPosition = function () {
        $('.content').css('min-height', window.innerHeight - 165);
    };

    /**
     * 修复样式.
     */
    let fixStyles = function () {
        fixPostCardWidth('navContainer');
        fixPostCardWidth('artDetail', 'prenext-posts');
        fixFooterPosition();
    };
    fixStyles();

    /*调整屏幕宽度时重新设置文章列的宽度，修复小间距问题*/
    $(window).resize(function () {
        fixStyles();
    });

    /*初始化瀑布流布局*/
    if ($.fn.masonry) $('#articles').masonry({
        itemSelector: '.article'
    });

    AOS.init({
        easing: 'ease-in-out-sine',
        duration: 700,
        delay: 100
    });

    /*文章内容详情的一些初始化特性*/
    let articleInit = function () {
        setupArticleSharing();
        markWideEquations();
        $('#articleContent a').attr('target', '_blank');

        // A normal link always works, including on mobile and without a PDF viewer.
        // Start a desktop preview only when the reader asks for that paper.
        for (const link of document.querySelectorAll('#articleContent a.paper-link')) {
            const toggle = document.createElement('button');
            toggle.type = 'button';
            toggle.className = 'paper-toggle';
            const preview = document.createElement('iframe');
            const paper = new URL(link.href).pathname.split('/').pop();
            preview.title = '论文预览 ' + paper;
            link.setAttribute('aria-label', '打开论文 PDF ' + paper);
            preview.className = 'paper-preview';
            preview.referrerPolicy = 'no-referrer';
            function collapse() {
                preview.remove();
                toggle.textContent = '预览 PDF';
                toggle.setAttribute('aria-label', '预览 PDF ' + paper);
                toggle.setAttribute('aria-expanded', 'false');
            }
            collapse();
            toggle.addEventListener('click', () => {
                if (preview.isConnected) return collapse();
                preview.src = link.href;
                toggle.after(preview);
                toggle.textContent = '收起预览';
                toggle.setAttribute('aria-label', '收起预览 ' + paper);
                toggle.setAttribute('aria-expanded', 'true');
            });
            link.after(toggle);
            mobile.addEventListener('change', collapse);
        }

        const toc = document.querySelector('.mobile-toc');
        if (toc) {
            const list = toc.querySelector('[role="navigation"]');
            const headings = document.getElementById('articleContent').querySelectorAll(toc.dataset.headings);
            for (const heading of headings) {
                if (!heading.id) continue;
                const link = document.createElement('a');
                link.textContent = heading.textContent.trim();
                link.href = '#' + encodeURIComponent(heading.id);
                link.className = 'toc-' + heading.localName;
                list.append(link);
            }
            toc.hidden = !list.childElementCount;
            list.addEventListener('click', () => { toc.open = false; });
        }

        $('#articleContent img').each(function () {
            let imgPath = $(this).attr('src');
            $(this).wrap('<div class="img-item" data-src="' + imgPath + '" data-sub-html=".caption"></div>');
            // 图片添加阴影
            $(this).addClass("img-shadow img-margin");
            // 图片添加字幕
            let alt = $(this).attr('alt');
            let title = $(this).attr('title');
            let captionText = "";
            // 如果alt为空，title来替
            if (alt === undefined || alt === "") {
                if (title !== undefined && title !== "") {
                    captionText = title;
                }
            } else {
                captionText = alt;
            }
            // 字幕不空，添加之
            if (captionText !== "") {
                let captionDiv = document.createElement('div');
                captionDiv.className = 'caption';
                let captionEle = document.createElement('b');
                captionEle.className = 'center-caption';
                captionEle.innerText = captionText;
                captionDiv.appendChild(captionEle);
                this.insertAdjacentElement('afterend', captionDiv)
            }
        });
        if ($.fn.lightGallery) $('#articleContent, #myGallery').lightGallery({
            selector: '.img-item',
            // 启用字幕
            subHtmlSelectorRelative: true
        });

        // progress bar init
        const progressElement = window.document.querySelector('.progress-bar');
        if (progressElement && typeof ScrollProgress === 'function') {
            new ScrollProgress((x, y) => {
                progressElement.style.width = y * 100 + '%';
            });
        }
    };
    articleInit();

    /*回到顶部*/
    $('#backTop').click(function () {
        $('body,html').animate({scrollTop: 0}, 400);
        return false;
    });

    /*监听滚动条位置*/
    let $nav = $('#headNav');
    let $backTop = $('.top-scroll');
    let readingTimer;
    // 当页面处于文章中部的时候刷新页面，因为此时无滚动，所以需要判断位置,给导航加上绿色。
    showOrHideNavBg($(window).scrollTop());
    $(window).scroll(function () {
        /* 回到顶部按钮根据滚动条的位置的显示和隐藏.*/
        let scroll = $(window).scrollTop();
        showOrHideNavBg(scroll);
    });

    function showOrHideNavBg(position) {
        const nearTop = position < 100;
        $nav.toggleClass('nav-transparent', nearTop);
        if (mobile.matches) {
            // Let the last lines of a paragraph remain readable when scrolling stops.
            clearTimeout(readingTimer);
            $backTop.toggle(!nearTop).removeClass('reading');
            if (!nearTop) readingTimer = setTimeout(() => $backTop.addClass('reading'), 1500);
        } else if (nearTop) {
            $backTop.slideUp(300);
        } else {
            $backTop.slideDown(300);
        }
    }

    	
	$(".nav-menu>li").hover(function(){
		$(this).children('ul').stop(true,true).show();
		 $(this).addClass('nav-show').siblings('li').removeClass('nav-show');
		
	},function(){
		$(this).children('ul').stop(true,true).hide();
		$('.nav-item.nav-show').removeClass('nav-show');
	})
	
    $('.m-nav-item>a').on('click',function(){
            if ($(this).next('ul').css('display') == "none") {
                $('.m-nav-item').children('ul').slideUp(300);
                $(this).next('ul').slideDown(100);
                $(this).parent('li').addClass('m-nav-show').siblings('li').removeClass('m-nav-show');
            }else{
                $(this).next('ul').slideUp(100);
                $('.m-nav-item.m-nav-show').removeClass('m-nav-show');
            }
    });

    // Use native tooltips, including a text alternative for icon-only links.
    for (const link of document.querySelectorAll('.tooltipped[data-tooltip]')) {
        link.title = link.dataset.tooltip;
        if (!link.textContent.trim() && !link.hasAttribute('aria-label')) {
            link.setAttribute('aria-label', link.title);
        }
    }
});

function applyNightMode(dark) {
    document.body.classList.toggle('DarkMode', dark);
    const icon = document.getElementById('sum-moon-icon');
    icon.classList.toggle('fa-sun', dark);
    icon.classList.toggle('fa-moon', !dark);
    document.dispatchEvent(new Event('themechange'));
}

let dark = false;
try { dark = localStorage.getItem('isDark') === '1'; } catch { /* Storage is optional. */ }
applyNightMode(dark);

function switchNightMode() {
    const next = !document.body.classList.contains('DarkMode');
    if (matchMedia('(min-width: 993px) and (prefers-reduced-motion: no-preference)').matches) {
        const sky = document.createElement('div');
        sky.className = 'Cuteen_DarkSky';
        sky.setAttribute('aria-hidden', 'true');
        sky.appendChild(document.createElement('div')).className = 'Cuteen_DarkPlanet';
        document.body.append(sky);
        setTimeout(() => $(sky).fadeOut(1000, () => sky.remove()), 2000);
    }
    applyNightMode(next);
    try { localStorage.setItem('isDark', next ? '1' : '0'); } catch { /* Keep this page usable. */ }
}

setTimeout(() => {
    const hour = new Date().getHours();
    if ((hour >= 19 || hour < 7) && !document.body.classList.contains('DarkMode')) {
        new M.Toast({ text: '晚上使用深色模式阅读更好哦。(ﾟ▽ﾟ)' });
    }
}, 2200);

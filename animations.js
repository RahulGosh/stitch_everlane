/*!
 * EVERLANE — Premium Micro-Interactions & Animation System
 * Apple / Aesop / COS / Arc'teryx quality motion design
 */
(function () {
  'use strict';

  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ─── INJECT GLOBAL CSS ──────────────────────────────────────────────── */
  const css = document.createElement('style');
  css.textContent = `

    /* ── Scroll Progress Bar ─────────────────────────── */
    #ev-progress {
      position: fixed; top: 0; left: 0; width: 0%;
      height: 2px; background: #000; z-index: 10000;
      transition: width 0.1s linear;
      pointer-events: none;
    }

    /* ── Custom Cursor ───────────────────────────────── */
    #ev-cursor {
      position: fixed; width: 8px; height: 8px;
      background: #000; border-radius: 50%;
      pointer-events: none; z-index: 99999;
      transform: translate(-50%, -50%);
      transition: width 0.2s ease, height 0.2s ease, opacity 0.2s ease,
                  background 0.2s ease;
      mix-blend-mode: multiply; will-change: transform;
    }
    #ev-cursor-ring {
      position: fixed; width: 34px; height: 34px;
      border: 1px solid rgba(0,0,0,0.25); border-radius: 50%;
      pointer-events: none; z-index: 99998;
      transform: translate(-50%, -50%);
      transition: width 0.3s ease, height 0.3s ease, border-color 0.2s ease;
      will-change: transform;
    }
    body:hover #ev-cursor { opacity: 1; }

    /* ── Page Load ───────────────────────────────────── */
    .ev-page-enter {
      animation: evPageEnter 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    @keyframes evPageEnter {
      from { opacity: 0; transform: translateY(10px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    /* ── Scroll Reveal Variants ──────────────────────── */
    .ev-fade-up, .ev-reveal {
      opacity: 0;
      transform: translateY(28px);
      transition: opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1),
                  transform 0.75s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .ev-fade-left { opacity: 0; transform: translateX(-28px);
      transition: opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1),
                  transform 0.75s cubic-bezier(0.16, 1, 0.3, 1); }
    .ev-fade-right { opacity: 0; transform: translateX(28px);
      transition: opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1),
                  transform 0.75s cubic-bezier(0.16, 1, 0.3, 1); }
    .ev-scale-in { opacity: 0; transform: scale(0.95);
      transition: opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1),
                  transform 0.75s cubic-bezier(0.16, 1, 0.3, 1); }
    .ev-blur-in { opacity: 0; filter: blur(8px);
      transition: opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1),
                  filter 0.75s cubic-bezier(0.16, 1, 0.3, 1); }

    /* Revealed state — only our own ev-* classes */
    .ev-in {
      opacity: 1 !important;
      transform: translateY(0) translateX(0) scale(1) !important;
      filter: none !important;
    }

    /* ── Stagger Grids ───────────────────────────────── */
    .ev-stagger > * {
      opacity: 0;
      transform: translateY(22px);
      transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1),
                  transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .ev-stagger.ev-in > *:nth-child(1)  { transition-delay:   0ms; }
    .ev-stagger.ev-in > *:nth-child(2)  { transition-delay:  75ms; }
    .ev-stagger.ev-in > *:nth-child(3)  { transition-delay: 150ms; }
    .ev-stagger.ev-in > *:nth-child(4)  { transition-delay: 225ms; }
    .ev-stagger.ev-in > *:nth-child(5)  { transition-delay: 300ms; }
    .ev-stagger.ev-in > *:nth-child(6)  { transition-delay: 375ms; }
    .ev-stagger.ev-in > *:nth-child(7)  { transition-delay: 450ms; }
    .ev-stagger.ev-in > *:nth-child(8)  { transition-delay: 525ms; }
    .ev-stagger.ev-in > *:nth-child(9)  { transition-delay: 600ms; }
    .ev-stagger.ev-in > *:nth-child(10) { transition-delay: 675ms; }
    .ev-stagger.ev-in > *:nth-child(11) { transition-delay: 750ms; }
    .ev-stagger.ev-in > *:nth-child(12) { transition-delay: 825ms; }
    .ev-stagger.ev-in > * { opacity: 1; transform: translateY(0); }

    /* ── Product Card Hover ──────────────────────────── */
    .ev-card {
      transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                  box-shadow 0.35s ease !important;
    }
    .ev-card:hover {
      transform: translateY(-5px) !important;
      box-shadow: 0 16px 40px rgba(0,0,0,0.09) !important;
    }
    .ev-card .ev-card-img {
      transition: transform 0.75s cubic-bezier(0.16, 1, 0.3, 1) !important;
    }
    .ev-card:hover .ev-card-img {
      transform: scale(1.05) !important;
    }
    .ev-card .ev-wishlist-btn {
      position: absolute; top: 12px; right: 12px;
      width: 30px; height: 30px; background: rgba(255,255,255,0.95);
      border-radius: 50%; display: flex; align-items: center;
      justify-content: center; cursor: pointer;
      opacity: 0; transform: scale(0.7);
      transition: opacity 0.2s ease, transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      z-index: 5;
    }
    .ev-card:hover .ev-wishlist-btn { opacity: 1; transform: scale(1); }
    .ev-wishlist-btn.ev-wishlisted span {
      font-variation-settings: 'FILL' 1; color: #D62127;
    }
    .ev-card .ev-quick-view {
      position: absolute; bottom: -44px; left: 0; right: 0;
      background: rgba(255,255,255,0.96); padding: 12px;
      text-align: center; font-size: 10px; font-weight: 600;
      letter-spacing: 0.1em; text-transform: uppercase;
      transition: bottom 0.32s cubic-bezier(0.16, 1, 0.3, 1);
      z-index: 4; cursor: pointer;
    }
    .ev-card:hover .ev-quick-view { bottom: 0; }

    /* ── Button Micro-interactions ───────────────────── */
    button:not(:disabled):not(.no-anim),
    a.btn, [role="button"]:not(.no-anim) {
      transition: transform 0.18s cubic-bezier(0.16, 1, 0.3, 1),
                  box-shadow 0.18s ease,
                  background-color 0.2s ease,
                  opacity 0.2s ease !important;
    }
    button:not(:disabled):not(.no-anim):hover {
      transform: translateY(-1px);
    }
    button:not(:disabled):not(.no-anim):active {
      transform: scale(0.96) !important;
      transition-duration: 0.08s !important;
    }
    button:disabled { opacity: 0.38; cursor: not-allowed; }

    /* ── Navigation Hover Underline ──────────────────── */
    nav a, .nav-link {
      position: relative;
    }
    nav a:not(.border-b-2)::after {
      content: '';
      position: absolute; bottom: -2px; left: 0;
      width: 0; height: 1px;
      background: currentColor;
      transition: width 0.28s ease;
    }
    nav a:not(.border-b-2):hover::after { width: 100%; }

    /* ── Image Zoom ──────────────────────────────────── */
    .ev-img-wrap { overflow: hidden; }
    .ev-img-wrap img {
      transition: transform 0.75s cubic-bezier(0.16, 1, 0.3, 1) !important;
    }
    .ev-img-wrap:hover img { transform: scale(1.06) !important; }

    /* ── Footer Links ────────────────────────────────── */
    footer a {
      position: relative; display: inline-block;
    }
    footer a::after {
      content: '';
      position: absolute; bottom: -1px; left: 0;
      width: 0; height: 1px; background: currentColor;
      transition: width 0.25s ease;
    }
    footer a:hover::after { width: 100%; }
    footer a, footer button {
      transition: transform 0.2s ease, opacity 0.2s ease !important;
    }
    footer a:hover, footer button:hover {
      transform: translateY(-1px) !important;
    }

    /* ── Wishlist Heart ──────────────────────────────── */
    @keyframes heartPop {
      0%   { transform: scale(1); }
      40%  { transform: scale(1.45); }
      70%  { transform: scale(0.9); }
      100% { transform: scale(1); }
    }
    .ev-heart-pop { animation: heartPop 0.35s cubic-bezier(0.16, 1, 0.3, 1); }

    /* ── Shimmer / Skeleton ──────────────────────────── */
    @keyframes shimmer {
      0%   { background-position: -400px 0; }
      100% { background-position: 400px 0; }
    }
    .ev-skeleton {
      background: linear-gradient(90deg, #f5f5f5 25%, #ebebeb 50%, #f5f5f5 75%);
      background-size: 800px 100%;
      animation: shimmer 1.6s infinite linear;
    }

    /* ── Cart Drawer ─────────────────────────────────── */
    .ev-cart-drawer {
      position: fixed; top: 0; right: -400px; width: 380px;
      max-width: 92vw; height: 100vh; background: #fff;
      z-index: 9000; overflow-y: auto;
      box-shadow: -8px 0 32px rgba(0,0,0,0.12);
      transition: right 0.45s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .ev-cart-drawer.ev-open { right: 0; }
    .ev-cart-overlay {
      position: fixed; inset: 0;
      background: rgba(0,0,0,0); z-index: 8999;
      transition: background 0.4s ease;
      pointer-events: none;
    }
    .ev-cart-overlay.ev-open {
      background: rgba(0,0,0,0.35);
      pointer-events: all;
      backdrop-filter: blur(2px);
    }

    /* ── Search Overlay ──────────────────────────────── */
    .ev-search-overlay {
      position: fixed; inset: 0; z-index: 9500;
      background: rgba(255,255,255,0);
      display: flex; flex-direction: column;
      align-items: center; justify-content: flex-start;
      padding-top: 80px;
      pointer-events: none;
      transition: background 0.35s ease;
    }
    .ev-search-overlay.ev-open {
      background: rgba(255,255,255,0.97);
      pointer-events: all;
      backdrop-filter: blur(8px);
    }
    .ev-search-overlay .ev-search-input-wrap {
      opacity: 0; transform: scale(0.94);
      transition: opacity 0.3s ease 0.1s, transform 0.3s cubic-bezier(0.16,1,0.3,1) 0.1s;
    }
    .ev-search-overlay.ev-open .ev-search-input-wrap {
      opacity: 1; transform: scale(1);
    }

    /* ── Navbar transition ───────────────────────────── */
    header {
      transition: transform 0.38s cubic-bezier(0.16, 1, 0.3, 1),
                  background-color 0.3s ease,
                  backdrop-filter 0.3s ease,
                  box-shadow 0.3s ease !important;
    }
    header.ev-nav-hidden { transform: translateY(-100%) !important; }
    header.ev-nav-blurred {
      background-color: rgba(255,255,255,0.90) !important;
      backdrop-filter: blur(12px) !important;
      -webkit-backdrop-filter: blur(12px) !important;
      box-shadow: 0 1px 0 rgba(0,0,0,0.06) !important;
    }

    /* ── Accordion ───────────────────────────────────── */
    .ev-accordion-body {
      overflow: hidden; max-height: 0;
      transition: max-height 0.42s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .ev-accordion-icon {
      transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .ev-accordion-open .ev-accordion-icon { transform: rotate(180deg); }

    /* ── Modal ───────────────────────────────────────── */
    .ev-modal-overlay {
      position: fixed; inset: 0;
      background: rgba(0,0,0,0); z-index: 9800;
      display: flex; align-items: center; justify-content: center;
      pointer-events: none;
      transition: background 0.35s ease;
      backdrop-filter: blur(0px);
    }
    .ev-modal-overlay.ev-open {
      background: rgba(0,0,0,0.55);
      pointer-events: all;
      backdrop-filter: blur(4px);
    }
    .ev-modal-box {
      background: #fff; padding: 40px;
      max-width: 540px; width: 90%;
      opacity: 0; transform: scale(0.92) translateY(16px);
      transition: opacity 0.32s cubic-bezier(0.16,1,0.3,1),
                  transform 0.32s cubic-bezier(0.16,1,0.3,1);
    }
    .ev-modal-overlay.ev-open .ev-modal-box {
      opacity: 1; transform: scale(1) translateY(0);
    }

    /* ── Form Focus ──────────────────────────────────── */
    input:focus, textarea:focus, select:focus {
      outline: none !important;
      transition: box-shadow 0.2s ease;
    }

    /* ── Scroll-based opacity for hero ──────────────── */
    .ev-hero-fade {
      transition: opacity 0.1s ease;
    }
  `;
  document.head.appendChild(css);


  /* ─── SCROLL PROGRESS BAR ────────────────────────────────────────────── */
  function initProgress() {
    const bar = document.createElement('div');
    bar.id = 'ev-progress';
    document.body.prepend(bar);

    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (docH > 0 ? (scrollTop / docH) * 100 : 0) + '%';
    }, { passive: true });
  }


  /* ─── CUSTOM CURSOR ──────────────────────────────────────────────────── */
  function initCursor() {
    if (RM || window.innerWidth < 768) return;

    const dot  = document.createElement('div'); dot.id  = 'ev-cursor';
    const ring = document.createElement('div'); ring.id = 'ev-cursor-ring';
    document.body.append(dot, ring);

    let mx = -200, my = -200, rx = -200, ry = -200;

    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

    let rafId;
    function loop() {
      rx += (mx - rx) * 0.11;
      ry += (my - ry) * 0.11;
      dot.style.left  = mx + 'px'; dot.style.top  = my + 'px';
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      rafId = requestAnimationFrame(loop);
    }
    loop();

    const enlarge = () => { ring.style.width = ring.style.height = '54px'; dot.style.opacity = '0.4'; };
    const shrink  = () => { ring.style.width = ring.style.height = '34px'; dot.style.opacity = '1'; };
    const imgHov  = () => { ring.style.width = ring.style.height = '46px'; };

    document.querySelectorAll('a,button,[role="button"],input,label').forEach(el => {
      el.addEventListener('mouseenter', enlarge);
      el.addEventListener('mouseleave', shrink);
    });
    document.querySelectorAll('img').forEach(el => {
      el.addEventListener('mouseenter', imgHov);
      el.addEventListener('mouseleave', shrink);
    });

    document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
    document.addEventListener('mouseenter', () => { dot.style.opacity = '1'; ring.style.opacity = '1'; });
  }


  /* ─── PAGE LOAD ──────────────────────────────────────────────────────── */
  function initPageLoad() {
    if (RM) return;
    document.body.classList.add('ev-page-enter');
  }


  /* ─── NAVBAR HIDE / REVEAL ───────────────────────────────────────────── */
  function initNavbar() {
    const header = document.querySelector('header');
    if (!header) return;

    let lastY = window.scrollY, ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = window.scrollY;

          if (y > 20) {
            header.classList.add('ev-nav-blurred');
          } else {
            header.classList.remove('ev-nav-blurred');
          }

          if (y > 80) {
            if (y > lastY + 4) {
              header.classList.add('ev-nav-hidden');
            } else if (y < lastY - 2) {
              header.classList.remove('ev-nav-hidden');
            }
          } else {
            header.classList.remove('ev-nav-hidden');
          }

          lastY = y;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }


  /* ─── SCROLL REVEAL ──────────────────────────────────────────────────── */
  function initScrollReveal() {
    // Only handle our own ev-* classes — existing page scripts manage their own
    if (RM) {
      document.querySelectorAll(
        '.ev-reveal,.ev-fade-up,.ev-fade-left,.ev-fade-right,.ev-scale-in,.ev-blur-in,.ev-stagger'
      ).forEach(el => el.classList.add('ev-in'));
      return;
    }

    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('ev-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -48px 0px' });

    const sel = [
      '.ev-reveal','.ev-fade-up','.ev-fade-left','.ev-fade-right',
      '.ev-scale-in','.ev-blur-in','.ev-stagger'
    ].join(',');

    document.querySelectorAll(sel).forEach(el => io.observe(el));
  }


  /* ─── AUTO-STAGGER GRIDS ─────────────────────────────────────────────── */
  function initStaggerGrids() {
    // Target every product / category / blog grid
    const gridSel = [
      '.grid.grid-cols-1.md\\:grid-cols-4',
      '.grid.grid-cols-2.md\\:grid-cols-6',
      '.grid.grid-cols-1.md\\:grid-cols-3',
      '.grid.grid-cols-1.md\\:grid-cols-2',
      '.grid.grid-cols-1.md\\:grid-cols-2.lg\\:grid-cols-3',
      '.grid.grid-cols-2.md\\:grid-cols-4',
    ];

    gridSel.forEach(sel => {
      try {
        document.querySelectorAll(sel).forEach(grid => {
          if (!grid.classList.contains('ev-stagger')) {
            // Only auto-stagger content grids (not layout grids)
            const children = grid.children;
            if (children.length >= 2 && children.length <= 16) {
              grid.classList.add('ev-stagger');
            }
          }
        });
      } catch(e) {}
    });
  }


  /* ─── HERO PARALLAX ──────────────────────────────────────────────────── */
  function initHeroParallax() {
    if (RM) return;

    const parallaxBgs = document.querySelectorAll('.parallax-bg');
    if (!parallaxBgs.length) return;

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      parallaxBgs.forEach(bg => {
        const section = bg.closest('section') || bg.parentElement;
        if (!section) return;
        const rect = section.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const ratio = y * 0.28;
        bg.style.transform = `translateY(${ratio}px) scale(1.06)`;
      });
    }, { passive: true });
  }


  /* ─── EDITORIAL SECTION PARALLAX ────────────────────────────────────── */
  function initEditorialParallax() {
    if (RM) return;

    const editorialImgs = document.querySelectorAll(
      'section .relative.h-\\[600px\\] img, section .h-\\[400px\\] img'
    );
    if (!editorialImgs.length) return;

    window.addEventListener('scroll', () => {
      editorialImgs.forEach(img => {
        const rect = img.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        const offset = (progress - 0.5) * 60;
        img.style.transform = `translateY(${offset}px)`;
      });
    }, { passive: true });
  }


  /* ─── PRODUCT CARDS ──────────────────────────────────────────────────── */
  function initProductCards() {
    // Find cards: .group elements containing an overflow-hidden image wrapper
    document.querySelectorAll('.group').forEach(card => {
      const imgWrap = card.querySelector(
        '.overflow-hidden.aspect-\\[3\\/4\\], .overflow-hidden.aspect-\\[4\\/5\\], .overflow-hidden.aspect-video'
      );
      if (!imgWrap) return;
      const img = imgWrap.querySelector('img');
      if (!img) return;

      card.classList.add('ev-card');
      img.classList.add('ev-card-img');
      imgWrap.style.overflow = 'hidden';
      imgWrap.style.position = 'relative';

      // Wishlist heart button
      if (!imgWrap.querySelector('.ev-wishlist-btn')) {
        const wl = document.createElement('button');
        wl.className = 'ev-wishlist-btn no-anim';
        wl.setAttribute('aria-label', 'Add to wishlist');
        wl.innerHTML = '<span class="material-symbols-outlined" style="font-size:15px;line-height:1;color:#1a1c1c">favorite</span>';

        wl.addEventListener('click', e => {
          e.stopPropagation(); e.preventDefault();
          wl.classList.toggle('ev-wishlisted');
          wl.classList.add('ev-heart-pop');
          wl.addEventListener('animationend', () => wl.classList.remove('ev-heart-pop'), { once: true });
        });
        imgWrap.appendChild(wl);
      }

      // Quick View button
      if (!imgWrap.querySelector('.ev-quick-view')) {
        const qv = document.createElement('div');
        qv.className = 'ev-quick-view font-label-caps';
        qv.textContent = 'Quick View';
        imgWrap.appendChild(qv);
      }
    });
  }


  /* ─── STORE / BLOG CARD IMAGE HOVER ─────────────────────────────────── */
  function initImageHover() {
    document.querySelectorAll(
      '.store-card, .editorial-image-hover, .category-card'
    ).forEach(el => {
      const wrap = el.querySelector('.overflow-hidden, .aspect-\\[4\\/5\\], .aspect-video');
      if (wrap) wrap.classList.add('ev-img-wrap');
    });
  }


  /* ─── MARQUEE ────────────────────────────────────────────────────────── */
  function initMarquee() {
    const marquees = document.querySelectorAll('.animate-marquee');
    if (!marquees.length) return;

    const style = document.createElement('style');
    style.textContent = `
      @keyframes ev-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      .animate-marquee {
        animation: ev-marquee 28s linear infinite;
        display: flex; width: max-content;
      }
      .animate-marquee:hover { animation-play-state: paused; }
    `;
    document.head.appendChild(style);
  }


  /* ─── MEGA MENU ENHANCED ─────────────────────────────────────────────── */
  function initMegaMenu() {
    const menu = document.getElementById('mega-menu');
    if (!menu) return;

    // Stagger its list items when it opens
    const listsItems = menu.querySelectorAll('li');
    listsItems.forEach((li, i) => {
      li.style.opacity = '0';
      li.style.transform = 'translateY(8px)';
      li.style.transition = `opacity 0.25s ease ${i * 30}ms, transform 0.25s ease ${i * 30}ms`;
    });

    const show = () => listsItems.forEach(li => {
      li.style.opacity = '1'; li.style.transform = 'translateY(0)';
    });
    const hide = () => listsItems.forEach(li => {
      li.style.opacity = '0'; li.style.transform = 'translateY(8px)';
    });

    menu.addEventListener('transitionend', () => {
      if (menu.classList.contains('mega-menu-visible')) show(); else hide();
    });

    const observer2 = new MutationObserver(() => {
      if (menu.classList.contains('mega-menu-visible')) show(); else hide();
    });
    observer2.observe(menu, { attributes: true, attributeFilter: ['class'] });
  }


  /* ─── ACCORDION ──────────────────────────────────────────────────────── */
  function initAccordions() {
    document.querySelectorAll('[data-accordion-trigger]').forEach(trigger => {
      const parent = trigger.closest('[data-accordion]');
      const body = parent && parent.querySelector('[data-accordion-content]');
      if (!body) return;

      body.classList.add('ev-accordion-body');
      const icon = trigger.querySelector('.material-symbols-outlined, svg');
      if (icon) icon.classList.add('ev-accordion-icon');

      trigger.addEventListener('click', () => {
        const open = parent.classList.contains('ev-accordion-open');
        if (open) {
          parent.classList.remove('ev-accordion-open');
          body.style.maxHeight = '0';
        } else {
          parent.classList.add('ev-accordion-open');
          body.style.maxHeight = body.scrollHeight + 'px';
        }
      });
    });
  }


  /* ─── FORM FLOATING LABEL EFFECT ────────────────────────────────────── */
  function initForms() {
    document.querySelectorAll('input[type="email"], input[type="text"], textarea').forEach(input => {
      input.addEventListener('focus', () => {
        input.style.transition = 'box-shadow 0.2s ease';
      });
    });
  }


  /* ─── HERO SCROLL OPACITY ────────────────────────────────────────────── */
  function initHeroFade() {
    if (RM) return;
    const heroText = document.querySelector('.absolute.inset-0.flex.flex-col.items-center.justify-center');
    if (!heroText) return;
    heroText.classList.add('ev-hero-fade');

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      const opacity = Math.max(0, 1 - y / 400);
      heroText.style.opacity = opacity;
    }, { passive: true });
  }


  /* ─── ANNOUNCEMENT BAR MARQUEE ───────────────────────────────────────── */
  function initAnnouncement() {
    // Smooth hide when scrolling past 80px
    const bar = document.querySelector('.bg-primary.text-on-primary.py-2');
    if (!bar || bar.tagName === 'BUTTON') return;

    bar.style.transition = 'height 0.3s ease, opacity 0.3s ease, padding 0.3s ease';
    const origHeight = bar.offsetHeight + 'px';

    let hidden = false;
    window.addEventListener('scroll', () => {
      if (window.scrollY > 80 && !hidden) {
        bar.style.height = '0';
        bar.style.opacity = '0';
        bar.style.padding = '0';
        hidden = true;
      } else if (window.scrollY <= 80 && hidden) {
        bar.style.height = origHeight;
        bar.style.opacity = '1';
        bar.style.padding = '';
        hidden = false;
      }
    }, { passive: true });
  }


  /* ─── INIT ───────────────────────────────────────────────────────────── */
  function init() {
    initProgress();
    initPageLoad();
    initNavbar();
    initHeroParallax();
    initEditorialParallax();
    initMarquee();
    initMegaMenu();
    initStaggerGrids();
    initScrollReveal();
    initProductCards();
    initImageHover();
    initAccordions();
    initForms();
    initHeroFade();
    initAnnouncement();

    if (window.innerWidth >= 768) initCursor();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

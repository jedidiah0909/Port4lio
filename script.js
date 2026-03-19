/* ============================================================
   script.js — Audu Jedidiah Portfolio
   All sections robust-guarded; runs after DOMContentLoaded.
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ─────────────────────────────────────────────────────────
     1. LOADER  — cinematic JD reveal with live % counter
  ───────────────────────────────────────────────────────── */
  (function () {
    var loader    = document.getElementById('loader');
    var fill      = document.getElementById('loaderFill');
    var fillDot   = document.getElementById('loaderFillDot');
    var pctEl     = document.getElementById('loaderPct');
    if (!loader) return;

    var progress = 0;
    var iv = setInterval(function () {
      progress += Math.random() * 16 + 4;
      if (progress >= 100) {
        progress = 100;
        clearInterval(iv);
        if (fill)    fill.style.width = '100%';
        if (fillDot) fillDot.style.left = '100%';
        if (pctEl)   pctEl.textContent = '100%';
        setTimeout(function () {
          loader.classList.add('hidden');
          /* Trigger hero animations */
          document.querySelectorAll('.reveal-up, .reveal-scale').forEach(function (el) {
            el.classList.add('go');
          });
        }, 420);
        return;
      }
      var c = Math.min(progress, 100);
      if (fill)    fill.style.width = c + '%';
      if (fillDot) fillDot.style.left = c + '%';
      if (pctEl)   pctEl.textContent = Math.floor(c) + '%';
    }, 80);
  }());


  /* ─────────────────────────────────────────────────────────
     2. CUSTOM CURSOR
  ───────────────────────────────────────────────────────── */
  (function () {
    var cursor    = document.getElementById('cursor');
    var cursorDot = document.getElementById('cursorDot');
    if (!cursor || !cursorDot) return;

    if ('ontouchstart' in window) {
      document.body.classList.add('touch');
      return;
    }

    var curX = 0, curY = 0, dotX = 0, dotY = 0;

    document.addEventListener('mousemove', function (e) {
      dotX = e.clientX;
      dotY = e.clientY;
      cursorDot.style.left = dotX + 'px';
      cursorDot.style.top  = dotY + 'px';
    });

    (function animCursor() {
      curX += (dotX - curX) * 0.12;
      curY += (dotY - curY) * 0.12;
      cursor.style.left = curX + 'px';
      cursor.style.top  = curY + 'px';
      requestAnimationFrame(animCursor);
    }());

    document.querySelectorAll('a, button, .tl-item, .service-card, .skill-tag, .cs-card').forEach(function (el) {
      el.addEventListener('mouseenter', function () { cursor.classList.add('hover'); });
      el.addEventListener('mouseleave', function () { cursor.classList.remove('hover'); });
    });
  }());


  /* ─────────────────────────────────────────────────────────
     3. NAVBAR — scroll shadow + tubelight active section
  ───────────────────────────────────────────────────────── */
  (function () {
    var nav     = document.getElementById('nav');
    var tlItems = document.querySelectorAll('.tl-item');

    function setTlActive(section) {
      tlItems.forEach(function (item) {
        item.classList.toggle('tl-active', item.dataset.section === section);
      });
    }

    function highlightNav() {
      var sections = document.querySelectorAll('section[id]');
      var current  = 'home';
      sections.forEach(function (s) {
        if (window.scrollY >= s.offsetTop - 160) current = s.id;
      });
      setTlActive(current);
    }

    window.addEventListener('scroll', function () {
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
      highlightNav();
    }, { passive: true });

    tlItems.forEach(function (item) {
      item.addEventListener('click', function () { setTlActive(item.dataset.section); });
    });

    highlightNav();
  }());


  /* ─────────────────────────────────────────────────────────
     4. MOBILE MENU — sticky top drawer  (BUG FIX: z-index + aria)
  ───────────────────────────────────────────────────────── */
  (function () {
    var menuBtn    = document.getElementById('navMenuBtn');
    var mobileMenu = document.getElementById('mobileMenu');
    var backdrop   = document.getElementById('mmBackdrop');
    if (!menuBtn || !mobileMenu) return;

    function openMenu() {
      menuBtn.classList.add('open');
      menuBtn.setAttribute('aria-expanded', 'true');
      mobileMenu.classList.add('open');
      mobileMenu.setAttribute('aria-hidden', 'false');
      if (backdrop) backdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      menuBtn.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      mobileMenu.classList.remove('open');
      mobileMenu.setAttribute('aria-hidden', 'true');
      if (backdrop) backdrop.classList.remove('open');
      document.body.style.overflow = '';
    }

    menuBtn.addEventListener('click', function () {
      mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
    });

    if (backdrop) backdrop.addEventListener('click', closeMenu);

    document.querySelectorAll('.mm-link').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }());


  /* ─────────────────────────────────────────────────────────
     5. SCROLL REVEAL
  ───────────────────────────────────────────────────────── */
  (function () {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });

    document.querySelectorAll('.js-reveal').forEach(function (el) {
      obs.observe(el);
    });
  }());


  /* ─────────────────────────────────────────────────────────
     7. CONTACT FORM
  ───────────────────────────────────────────────────────── */
  (function () {
    var form    = document.getElementById('contactForm');
    var btn     = document.getElementById('formSubmit');
    var success = document.getElementById('formSuccess');
    if (!form || !btn) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      btn.textContent = 'Sending\u2026';
      btn.disabled    = true;
      setTimeout(function () {
        form.reset();
        btn.textContent = 'Message Sent \u2713';
        if (success) success.classList.add('show');
        showToast('Message sent! I\'ll reply within 24 hours.');
        setTimeout(function () {
          btn.textContent = 'Send Message';
          btn.disabled    = false;
          if (success) success.classList.remove('show');
        }, 4000);
      }, 1400);
    });
  }());


  /* ─────────────────────────────────────────────────────────
     8. TOAST
  ───────────────────────────────────────────────────────── */
  var toastEl  = document.getElementById('toast');
  var toastTmr = null;

  function showToast(msg, dur) {
    if (!toastEl) return;
    dur = dur || 3000;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTmr);
    toastTmr = setTimeout(function () { toastEl.classList.remove('show'); }, dur);
  }


  /* ─────────────────────────────────────────────────────────
     9. FOOTER YEAR
  ───────────────────────────────────────────────────────── */
  var yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  /* ─────────────────────────────────────────────────────────
     10. SMOOTH SCROLL FALLBACK
  ───────────────────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });


  /* ─────────────────────────────────────────────────────────
     11. PARALLAX ORBS
  ───────────────────────────────────────────────────────── */
  (function () {
    var orb1 = document.querySelector('.orb-1');
    var orb2 = document.querySelector('.orb-2');
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (orb1) orb1.style.transform = 'translateY(' + (y * 0.18) + 'px)';
      if (orb2) orb2.style.transform = 'translateY(' + (y * -0.12) + 'px)';
    }, { passive: true });
  }());


  /* ─────────────────────────────────────────────────────────
     12. SHADER ANIMATION — hero background
  ───────────────────────────────────────────────────────── */
  (function () {
    var container = document.getElementById('shaderCanvas');
    if (!container || typeof THREE === 'undefined') return;

    var camera   = new THREE.Camera();
    camera.position.z = 1;

    var scene    = new THREE.Scene();
    var geometry = new THREE.PlaneGeometry(2, 2);
    var uniforms = {
      time:       { value: 1.0 },
      resolution: { value: new THREE.Vector2() }
    };

    var material = new THREE.ShaderMaterial({
      uniforms: uniforms,
      vertexShader:   'void main() { gl_Position = vec4(position, 1.0); }',
      fragmentShader: [
        'precision highp float;',
        'uniform vec2 resolution;',
        'uniform float time;',
        'void main(void) {',
        '  vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);',
        '  float t = time * 0.05;',
        '  float lineWidth = 0.002;',
        '  vec3 color = vec3(0.0);',
        '  for(int j = 0; j < 3; j++){',
        '    for(int i = 0; i < 5; i++){',
        '      color[j] += lineWidth*float(i*i) / abs(fract(t - 0.01*float(j)+float(i)*0.01)*5.0 - length(uv) + mod(uv.x+uv.y, 0.2));',
        '    }',
        '  }',
        '  gl_FragColor = vec4(color[0], color[1], color[2], 1.0);',
        '}'
      ].join('\n')
    });

    scene.add(new THREE.Mesh(geometry, material));

    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    function resizeShader() {
      var w = container.clientWidth;
      var h = container.clientHeight;
      renderer.setSize(w, h, false);
      uniforms.resolution.value.set(renderer.domElement.width, renderer.domElement.height);
    }
    resizeShader();
    window.addEventListener('resize', resizeShader, { passive: true });

    (function animShader() {
      requestAnimationFrame(animShader);
      uniforms.time.value += 0.05;
      renderer.render(scene, camera);
    }());
  }());


  /* ─────────────────────────────────────────────────────────
     13. GLASS TESTIMONIAL CARD STACK
     Ported from 21st.dev glass-testimonial-swiper
  ───────────────────────────────────────────────────────── */
  (function () {
    var VISIBLE_BEHIND = 2;

    var data = [
      {
        initials: 'GN',
        name: 'GNSL Boss',
        role: 'Founder, GNSL Brand',
        quote: 'Jedidiah built our e-commerce store from scratch. The attention to detail, the speed, and the final result exceeded every expectation. Sales went up the week we launched.',
        tags: [{ text: 'E-COMMERCE', type: 'featured' }, { text: 'Client', type: 'default' }],
        stats: [{ icon: 'briefcase', text: 'E-Commerce' }, { icon: 'check', text: 'Verified' }],
        gradient: 'linear-gradient(135deg, #10b981, #059669)'
      },
      {
        initials: 'AO',
        name: 'Anthony Ohemu',
        role: 'Product Designer & Collaborator',
        quote: "Jay Jay is one of those rare developers who genuinely cares about the product. He doesn't just build what you ask for — he makes it better. A pleasure to work alongside.",
        tags: [{ text: 'Collaborator', type: 'default' }, { text: 'UI/UX', type: 'default' }],
        stats: [{ icon: 'users', text: 'Long-term' }, { icon: 'star', text: '5 Stars' }],
        gradient: 'linear-gradient(135deg, #5e6ad2, #8b5cf6)'
      },
      {
        initials: 'SC',
        name: 'Sarah Chen',
        role: 'Product Manager at TechFlow',
        quote: 'The automation workflows Jedidiah set up using n8n completely changed how we handle leads. What used to take hours now runs on its own. Absolutely worth every penny.',
        tags: [{ text: 'FEATURED', type: 'featured' }, { text: 'Automation', type: 'default' }],
        stats: [{ icon: 'zap', text: 'n8n Automation' }, { icon: 'check', text: 'Verified' }],
        gradient: 'linear-gradient(135deg, #ec4899, #d946ef)'
      },
      {
        initials: 'JK',
        name: 'James Kim',
        role: 'Engineering Lead at DataPro',
        quote: "Outstanding support and robust implementation. It's rare to find a developer who delivers on every promise with consistency and polish. Jedidiah is that developer.",
        tags: [{ text: 'Enterprise', type: 'default' }, { text: 'Web Dev', type: 'default' }],
        stats: [{ icon: 'briefcase', text: 'Enterprise' }, { icon: 'star', text: '5 Stars' }],
        gradient: 'linear-gradient(135deg, #f59e0b, #d97706)'
      },
      {
        initials: 'LT',
        name: 'Lisa Thompson',
        role: 'VP of Technology at FutureNet',
        quote: 'The website Jedidiah built for us is fast, beautiful, and has significantly improved our lead conversion rate. His grasp of both design and performance is exceptional.',
        tags: [{ text: 'Landing Page', type: 'default' }, { text: 'Growth', type: 'featured' }],
        stats: [{ icon: 'trending', text: 'Higher Conversions' }, { icon: 'check', text: 'Verified' }],
        gradient: 'linear-gradient(135deg, #3b82f6, #6366f1)'
      }
    ];

    var wrap = document.getElementById('tsStack');
    var paginationEl = document.getElementById('tsPagination');
    if (!wrap || !paginationEl) return;

    var total     = data.length;
    var activeIdx = 0;
    var isDragging  = false;
    var dragStartX  = 0;
    var dragOffset  = 0;
    var dragCardEl  = null;
    var autoTimer   = null;

    /* SVG icons (inline, no external deps) */
    var iconPaths = {
      briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
      check:     '<polyline points="20 6 9 17 4 12"/>',
      users:     '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
      star:      '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
      zap:       '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
      trending:  '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>'
    };

    function makeIcon(type) {
      var d = iconPaths[type] || iconPaths.check;
      return '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
    }

    /* Build cards */
    var cardEls = data.map(function (item, i) {
      var card = document.createElement('div');
      card.className = 'ts-card' + (i === 0 ? ' is-active' : '');
      card.setAttribute('data-index', String(i));

      var tagsHTML  = item.tags.map(function (t) {
        return '<span class="ts-tag ts-tag-' + t.type + '">' + t.text + '</span>';
      }).join('');

      var statsHTML = item.stats.map(function (s) {
        return '<span class="ts-stat">' + makeIcon(s.icon) + s.text + '</span>';
      }).join('');

      card.innerHTML =
        '<div class="ts-card-header">' +
          '<div class="ts-avatar" style="background:' + item.gradient + '">' + item.initials + '</div>' +
          '<div>' +
            '<div class="ts-card-name">' + item.name + '</div>' +
            '<div class="ts-card-role">' + item.role + '</div>' +
          '</div>' +
        '</div>' +
        '<p class="ts-card-quote">' + item.quote + '</p>' +
        '<div class="ts-card-footer">' +
          '<div class="ts-tags">' + tagsHTML + '</div>' +
          '<div class="ts-stats">' + statsHTML + '</div>' +
        '</div>';

      wrap.insertBefore(card, paginationEl);
      return card;
    });

    /* Pagination dots */
    data.forEach(function (_, i) {
      var btn = document.createElement('button');
      btn.className = 'ts-dot' + (i === 0 ? ' active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-label', 'Testimonial ' + (i + 1));
      btn.addEventListener('click', function () { navigate(i); });
      paginationEl.appendChild(btn);
    });

    function applyStyles() {
      cardEls.forEach(function (card, i) {
        var display = (i - activeIdx + total) % total;

        if (display === 0) {
          card.style.transform = isDragging && card === dragCardEl
            ? 'translateX(' + dragOffset + 'px) scale(1)'
            : 'translateX(0) scale(1) translateY(0)';
          card.style.opacity = '1';
          card.style.zIndex  = String(total + 2);
          card.classList.add('is-active');
        } else if (display <= VISIBLE_BEHIND) {
          var sc = 1 - 0.05 * display;
          var ty = display * 16;
          card.style.transform = 'scale(' + sc + ') translateY(' + ty + 'px)';
          card.style.opacity   = String(1 - 0.22 * display);
          card.style.zIndex    = String(total + 2 - display);
          card.classList.remove('is-active');
        } else {
          card.style.transform = 'scale(0.85) translateY(32px)';
          card.style.opacity   = '0';
          card.style.zIndex    = '0';
          card.classList.remove('is-active');
        }
      });

      paginationEl.querySelectorAll('.ts-dot').forEach(function (d, i) {
        d.classList.toggle('active', i === activeIdx);
      });
    }

    function navigate(newIdx) {
      activeIdx = ((newIdx % total) + total) % total;
      applyStyles();
      resetAutoplay();
    }

    /* Drag / swipe */
    function onDragStart(e) {
      var idx = parseInt(e.currentTarget.getAttribute('data-index'), 10);
      if (idx !== activeIdx) return;
      isDragging = true;
      dragCardEl = e.currentTarget;
      dragStartX = e.touches ? e.touches[0].clientX : e.clientX;
      dragOffset = 0;
      dragCardEl.classList.add('is-dragging');
    }

    function onDragMove(e) {
      if (!isDragging) return;
      var cx = e.touches ? e.touches[0].clientX : e.clientX;
      dragOffset = cx - dragStartX;
      applyStyles();
    }

    function onDragEnd() {
      if (!isDragging) return;
      isDragging = false;
      if (dragCardEl) dragCardEl.classList.remove('is-dragging');
      if (Math.abs(dragOffset) > 60) {
        navigate(activeIdx + (dragOffset < 0 ? 1 : -1));
      } else {
        dragOffset = 0;
        applyStyles();
      }
      dragOffset = 0;
      dragCardEl = null;
    }

    cardEls.forEach(function (card) {
      card.addEventListener('mousedown',  onDragStart);
      card.addEventListener('touchstart', onDragStart, { passive: true });
    });
    window.addEventListener('mousemove',  onDragMove);
    window.addEventListener('touchmove',  onDragMove,  { passive: true });
    window.addEventListener('mouseup',    onDragEnd);
    window.addEventListener('touchend',   onDragEnd);

    /* Autoplay */
    function startAutoplay() {
      autoTimer = setInterval(function () { navigate(activeIdx + 1); }, 5000);
    }
    function resetAutoplay() { clearInterval(autoTimer); startAutoplay(); }

    wrap.addEventListener('mouseenter', function () { clearInterval(autoTimer); });
    wrap.addEventListener('mouseleave', startAutoplay);

    applyStyles();
    startAutoplay();
  }());


  /* ─────────────────────────────────────────────────────────
     15. CARD STACK — Projects
  ───────────────────────────────────────────────────────── */
  (function () {
    var items = (function () {
      var nodes  = document.querySelectorAll('#cs-projects article[data-title]');
      var result = [];
      nodes.forEach(function (el, i) {
        result.push({
          id:          i + 1,
          title:       el.getAttribute('data-title')  || '',
          description: el.getAttribute('data-desc')   || '',
          tag:         el.getAttribute('data-tag')    || '',
          imageSrc:    el.getAttribute('data-img')    || '',
          href:        el.getAttribute('data-href')   || '#'
        });
      });
      return result;
    }());

    var cfg = {
      initialIndex: 0, maxVisible: 7,
      cardWidth: 520, cardHeight: 320,
      overlap: 0.48, spreadDeg: 48,
      perspectivePx: 1100, depthPx: 140,
      tiltXDeg: 12, activeLiftPx: 22,
      activeScale: 1.03, inactiveScale: 0.94,
      loop: true, autoAdvance: true,
      intervalMs: 2800, pauseOnHover: true, showDots: true
    };

    var len    = items.length;
    var stage  = document.getElementById('csStage');
    var dotsEl = document.getElementById('csDots');
    var extLink = document.getElementById('csExtLink');
    var wrapEl  = document.getElementById('cardStackWrap');
    if (!stage || !len) return;

    var active    = wrapIndex(cfg.initialIndex);
    var hovering  = false;
    var autoTimer = null;
    var maxOffset   = Math.max(0, Math.floor(cfg.maxVisible / 2));
    var cardSpacing = Math.max(10, Math.round(cfg.cardWidth * (1 - cfg.overlap)));
    var stepDeg     = maxOffset > 0 ? cfg.spreadDeg / maxOffset : 0;

    function wrapIndex(n) { return ((n % len) + len) % len; }
    function signedOffset(i, act) {
      var raw = i - act;
      if (!cfg.loop || len <= 1) return raw;
      var alt = raw > 0 ? raw - len : raw + len;
      return Math.abs(alt) < Math.abs(raw) ? alt : raw;
    }

    var cards = items.map(function (item, i) {
      var el = document.createElement('div');
      el.className = 'cs-card';
      el.setAttribute('data-index', i);
      el.innerHTML =
        '<div class="cs-card-img"><img src="' + item.imageSrc + '" alt="' + item.title + '" draggable="false" loading="eager"></div>' +
        '<div class="cs-card-overlay"></div>' +
        '<div class="cs-card-content">' +
          '<span class="cs-card-tag">' + item.tag + '</span>' +
          '<div class="cs-card-title">' + item.title + '</div>' +
          '<div class="cs-card-desc">'  + item.description + '</div>' +
          '<div class="cs-card-visit">' +
            '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6"/><polyline points="16 3 21 3 21 8"/><line x1="10" y1="14" x2="21" y2="3"/></svg>' +
            'Visit live demo' +
          '</div>' +
        '</div>';

      var clickDragDist = 0;
      el.addEventListener('click', function () {
        var idx = parseInt(el.dataset.index, 10);
        if (idx !== active) { goTo(idx); return; }
        if (clickDragDist < 8 && item.href && item.href !== '#') {
          window.open(item.href, '_blank', 'noopener,noreferrer');
        }
      });

      stage.appendChild(el);

      var dragStart = null, dragLive = null;
      var THRESHOLD = Math.min(160, cfg.cardWidth * 0.22);

      el.addEventListener('mousedown', function (e) {
        if (parseInt(el.dataset.index, 10) !== active) return;
        dragStart = e.clientX; dragLive = e.clientX; clickDragDist = 0;
        e.preventDefault();
      });
      window.addEventListener('mousemove', function (e) {
        if (dragStart === null || parseInt(el.dataset.index, 10) !== active) return;
        dragLive = e.clientX;
        clickDragDist = Math.abs(dragLive - dragStart);
        el.style.transition = 'none';
        applyTransform(el, active, active, dragLive - dragStart);
      });
      window.addEventListener('mouseup', function (e) {
        if (dragStart === null) return;
        if (parseInt(el.dataset.index, 10) !== active) { dragStart = null; return; }
        var dx = e.clientX - dragStart;
        dragStart = null;
        el.style.transition = '';
        if (dx > THRESHOLD)       prev();
        else if (dx < -THRESHOLD) next();
        else                      render();
      });

      var touchStartX = null;
      el.addEventListener('touchstart', function (e) {
        if (parseInt(el.dataset.index, 10) !== active) return;
        touchStartX = e.touches[0].clientX;
      }, { passive: true });
      el.addEventListener('touchend', function (e) {
        if (touchStartX === null || parseInt(el.dataset.index, 10) !== active) { touchStartX = null; return; }
        var dx = e.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (dx > THRESHOLD) prev();
        else if (dx < -THRESHOLD) next();
      }, { passive: true });

      return el;
    });

    var dots = [];
    if (cfg.showDots && dotsEl) {
      items.forEach(function (item, i) {
        var btn = document.createElement('button');
        btn.className = 'cs-dot';
        btn.setAttribute('aria-label', 'Go to ' + item.title);
        btn.addEventListener('click', function () { goTo(i); });
        dotsEl.appendChild(btn);
        dots.push(btn);
      });
    }

    function applyTransform(el, cardIdx, activeIdx, dragDx) {
      dragDx = dragDx || 0;
      var off   = signedOffset(cardIdx, activeIdx);
      var abs   = Math.abs(off);
      var isAct = off === 0;
      var x     = off * cardSpacing + dragDx;
      var y     = abs * 10;
      var z     = -abs * cfg.depthPx;
      var scale = isAct ? cfg.activeScale : cfg.inactiveScale;
      var liftY = isAct ? -cfg.activeLiftPx : 0;
      el.style.opacity  = abs > maxOffset ? 0 : (isAct ? 1 : 0.7);
      el.style.zIndex   = 100 - abs;
      el.style.transform =
        'translateX(' + x + 'px) translateY(' + (y + liftY) + 'px) ' +
        'translateZ(' + z + 'px) rotateZ(' + (off * stepDeg) + 'deg) ' +
        'rotateX(' + (isAct ? 0 : cfg.tiltXDeg) + 'deg) scale(' + scale + ')';
    }

    function render() {
      cards.forEach(function (el, i) {
        var off = signedOffset(i, active);
        el.classList.toggle('cs-active', off === 0);
        el.style.display = Math.abs(off) > maxOffset ? 'none' : '';
        el.style.transition = '';
        applyTransform(el, i, active);
      });
      dots.forEach(function (d, i) { d.classList.toggle('cs-dot-active', i === active); });
      if (extLink) {
        var href = items[active].href || '#';
        extLink.href = href;
        extLink.style.display = href && href !== '#' ? '' : 'none';
      }
    }

    function goTo(idx) { active = wrapIndex(idx); render(); resetAutoplay(); }
    function prev()    { goTo(active - 1); }
    function next()    { goTo(active + 1); }

    function startAutoplay() {
      if (!cfg.autoAdvance) return;
      stopAutoplay();
      autoTimer = setInterval(function () {
        if (cfg.pauseOnHover && hovering) return;
        if (cfg.loop || active < len - 1) next();
      }, Math.max(700, cfg.intervalMs));
    }
    function stopAutoplay()  { clearInterval(autoTimer); autoTimer = null; }
    function resetAutoplay() { stopAutoplay(); startAutoplay(); }

    if (wrapEl) {
      wrapEl.addEventListener('mouseenter', function () { hovering = true; });
      wrapEl.addEventListener('mouseleave', function () { hovering = false; });
      wrapEl.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft')  { prev(); e.preventDefault(); }
        if (e.key === 'ArrowRight') { next(); e.preventDefault(); }
      });
    }

    render();
    startAutoplay();
  }());


  /* ─────────────────────────────────────────────────────────
     16. ANIMATED FOOTER WAVE
  ───────────────────────────────────────────────────────── */
  (function () {
    var BAR_COUNT = 23;
    var container = document.getElementById('waveContainer');
    var footerEl  = document.getElementById('footerWave');
    if (!container || !footerEl) return;

    var bars = [];
    for (var i = 0; i < BAR_COUNT; i++) {
      var bar = document.createElement('div');
      bar.className = 'wave-bar';
      bar.style.height = (i + 1) + 'px';
      container.appendChild(bar);
      bars.push(bar);
    }

    var t = 0, rafId = null;

    function animateWave() {
      var offset = 0;
      bars.forEach(function (bar, index) {
        offset += Math.max(0, 20 * Math.sin((t + index) * 0.3));
        bar.style.transform = 'translateY(' + (index + offset) + 'px)';
      });
      t += 0.1;
      rafId = requestAnimationFrame(animateWave);
    }

    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        if (!rafId) animateWave();
      } else {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      }
    }, { threshold: 0.15 }).observe(footerEl);

    var backBtn = document.getElementById('backToTop');
    if (backBtn) {
      backBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }());

}); /* end DOMContentLoaded */
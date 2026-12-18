/* Nido device setup — detects phone/tablet/desktop, OS, browser and device model.
   Desktop layout is left untouched; mobile setup/profile attributes drive mobile CSS. */
(function () {
  'use strict';

  function parseDevice(ua) {
    ua = ua || '';
    var out = {
      os: 'other', osName: 'Other', osVersion: '',
      kind: 'desktop', brand: '', model: '',
      browser: 'Browser', browserVersion: '', engine: ''
    };
    var m;
    var touch = (navigator.maxTouchPoints || 0) > 0 ||
      ('ontouchstart' in window) ||
      (window.matchMedia && matchMedia('(pointer: coarse)').matches);

    if (/iPhone|iPod/.test(ua)) {
      out.os = 'ios'; out.osName = 'iOS'; out.kind = 'phone';
      out.brand = 'Apple'; out.model = /iPod/.test(ua) ? 'iPod touch' : 'iPhone';
      m = ua.match(/OS (\d+)[_.](\d+)(?:[_.](\d+))?/);
      if (m) out.osVersion = m[1] + '.' + m[2] + (m[3] ? '.' + m[3] : '');
    } else if (/iPad/.test(ua) || (/Macintosh/.test(ua) && touch)) {
      out.os = 'ios'; out.osName = 'iPadOS'; out.kind = 'tablet';
      out.brand = 'Apple'; out.model = 'iPad';
      m = ua.match(/OS (\d+)[_.](\d+)/);
      if (m) out.osVersion = m[1] + '.' + m[2];
    } else if ((m = ua.match(/Android\s*([\d.]+)?/))) {
      out.os = 'android'; out.osName = 'Android'; out.kind = 'phone';
      out.osVersion = (m[1] || '').replace(/_/g, '.');
      var paren = ua.match(/\(([^)]*)\)/);
      var segs = paren ? paren[1].split(';') : [];
      var model = '';
      for (var i = 0; i < segs.length; i++) {
        var s = segs[i].trim();
        if (!s || /^(Linux|Android|U|wv|K|Mobile|Tablet|Build\/|Version\/)/i.test(s)) continue;
        if (/Android\s/i.test(s)) continue;
        model = s.replace(/\s*Build\/.*$/i, '');
        break;
      }
      if (/Tablet/i.test(ua) || (window.screen && screen.width >= 768 && !/Mobile/i.test(ua))) out.kind = 'tablet';
      out.model = model || 'Android device';
      out.brand = guessBrand(model, ua);
    } else if (/Windows Phone|IEMobile|BlackBerry|Opera Mini|Silk/i.test(ua)) {
      out.os = 'other'; out.osName = 'Mobile'; out.kind = 'phone'; out.model = 'Mobile device';
    } else if (/Android/.test(ua)) {
      out.os = 'android'; out.osName = 'Android'; out.kind = 'phone';
    } else if (/Windows/.test(ua)) {
      out.os = 'windows'; out.osName = 'Windows'; out.osVersion = /Windows NT 10/.test(ua) ? '10/11' : '';
      out.brand = 'PC'; out.model = 'Windows PC';
    } else if (/Macintosh|Mac OS X/.test(ua)) {
      out.os = 'macos'; out.osName = 'macOS'; out.brand = 'Apple'; out.model = 'Mac';
      m = ua.match(/Mac OS X (\d+)[_.](\d+)/); if (m) out.osVersion = m[1] + '.' + m[2];
    } else if (/CrOS/.test(ua)) {
      out.os = 'chromeos'; out.osName = 'ChromeOS'; out.brand = 'Chromebook'; out.model = 'Chromebook';
    } else if (/Linux/.test(ua)) {
      out.os = 'linux'; out.osName = 'Linux'; out.brand = 'PC'; out.model = 'Linux PC';
    }

    if (/SamsungBrowser\/([\d.]+)/.test(ua)) {
      out.browser = 'Samsung Internet'; out.browserVersion = RegExp.$1; out.engine = 'Blink';
    } else if (/EdgA?\/([\d.]+)/.test(ua)) {
      out.browser = 'Edge'; out.browserVersion = RegExp.$1; out.engine = 'Blink';
    } else if (/OPR\/([\d.]+)/.test(ua)) {
      out.browser = 'Opera'; out.browserVersion = RegExp.$1; out.engine = 'Blink';
    } else if (/Firefox\/([\d.]+)/.test(ua)) {
      out.browser = 'Firefox'; out.browserVersion = RegExp.$1;
      out.engine = out.os === 'android' ? 'Gecko' : 'Gecko';
    } else if (/FxiOS\/([\d.]+)/.test(ua)) {
      out.browser = 'Firefox'; out.browserVersion = RegExp.$1; out.engine = 'WebKit';
    } else if (/CriOS\/([\d.]+)/.test(ua)) {
      out.browser = 'Chrome'; out.browserVersion = RegExp.$1; out.engine = 'WebKit';
    } else if (/Chrome\/([\d.]+)/.test(ua)) {
      out.browser = 'Chrome'; out.browserVersion = RegExp.$1; out.engine = 'Blink';
    } else if ((m = ua.match(/Version\/([\d.]+).*Safari\//))) {
      out.browser = 'Safari'; out.browserVersion = m[1]; out.engine = 'WebKit';
    } else if (/Safari\//.test(ua)) {
      out.browser = 'Safari'; out.browserVersion = ''; out.engine = 'WebKit';
    }

    out.setup = out.kind === 'desktop' ? 'desktop' :
      (out.os === 'ios' || out.os === 'android') ? out.os + '-' + out.kind : 'mobile-other';
    return out;
  }

  function guessBrand(model, ua) {
    var s = (model + ' ' + ua).toLowerCase();
    if (/pixel/.test(s)) return 'Google';
    if (/sm-|galaxy/.test(s)) return 'Samsung';
    if (/redmi|poco|xiaomi|mi\s|m210|2201/.test(s)) return 'Xiaomi';
    if (/oneplus/.test(s)) return 'OnePlus';
    if (/moto|motorola/.test(s)) return 'Motorola';
    if (/huawei|honor/.test(s)) return 'Huawei';
    if (/oppo/.test(s)) return 'OPPO';
    if (/vivo/.test(s)) return 'vivo';
    if (/realme/.test(s)) return 'realme';
    return '';
  }

  function apply(d) {
    var root = document.documentElement;
    root.setAttribute('data-setup', d.setup);
    root.setAttribute('data-device-kind', d.kind);
    root.setAttribute('data-os', d.os);
    root.setAttribute('data-os-version', d.osVersion || '');
    root.setAttribute('data-device-brand', d.brand || '');
    root.setAttribute('data-device-model', d.model || '');
    root.setAttribute('data-browser', d.browser || '');
    root.setAttribute('data-browser-engine', d.engine || '');
    var mobile = d.setup !== 'desktop';
    if (mobile) {
      root.classList.add('is-mobile', 'setup-' + d.setup);
      function vh() { root.style.setProperty('--nido-vh', window.innerHeight + 'px'); }
      vh();
      window.addEventListener('resize', vh, { passive: true });
      window.addEventListener('orientationchange', vh, { passive: true });
      if (window.visualViewport) window.visualViewport.addEventListener('resize', vh, { passive: true });
    }
    return d;
  }

  function rootSet(k, v) { document.documentElement.setAttribute('data-' + k, v == null ? '' : String(v)); }

  function getUid() {
    var u = '';
    try {
      u = localStorage.getItem('nido.uid') || localStorage.getItem('nido.diaguid') || '';
      if (!u) u = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
      localStorage.setItem('nido.uid', u);
      if (!localStorage.getItem('nido.diaguid')) localStorage.setItem('nido.diaguid', u);
    } catch (e) { if (!u) u = 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }
    return u;
  }

  function sendDevice(d) {
    if (!/^https?:$/.test(location.protocol)) return;
    if (/^\/(report|api)\/?/.test(location.pathname)) return;
    var info = {
      tag: 'device', v: 2, setup: d.setup, deviceType: d.kind,
      os: d.os, osName: d.osName, osVersion: d.osVersion || '',
      brand: d.brand || '', model: d.model || '',
      browser: d.browser || '', browserVersion: d.browserVersion || '', engine: d.engine || '',
      ua: navigator.userAgent || '',
      screen: [screen.width || 0, screen.height || 0],
      viewport: [document.documentElement.clientWidth || window.innerWidth, window.innerHeight],
      dpr: +(window.devicePixelRatio || 1).toFixed(2),
      touch: navigator.maxTouchPoints || 0,
      coarse: !!(window.matchMedia && matchMedia('(pointer: coarse)').matches),
      hover: !!(window.matchMedia && matchMedia('(hover: hover)').matches),
      standalone: !!(window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true,
      page: location.pathname
    };
    var key = 'nido.device.v2';
    var fp = [info.setup, info.os, info.osVersion, info.model, info.browser, info.screen.join('x'), info.dpr].join('|');
    try {
      var prev = JSON.parse(localStorage.getItem(key) || 'null');
      if (prev && prev.fp === fp && Date.now() - prev.ts < 86400000) return;
    } catch (e) {}
    function post() {
      try {
        fetch('/api/pool', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ uid: getUid(), kind: 'diag', diag: JSON.stringify(info) }),
          keepalive: true
        }).then(function (r) {
          if (r && r.ok) { try { localStorage.setItem(key, JSON.stringify({ fp: fp, ts: Date.now() })); } catch (e) {} }
        }).catch(function () {});
      } catch (e) {}
    }
    var sent = false;
    function fire() { if (sent) return; sent = true; post(); }
    var uad = navigator.userAgentData;
    if (uad && uad.getHighEntropyValues) {
      try {
        uad.getHighEntropyValues(['model', 'platform', 'platformVersion', 'fullVersionList']).then(function (h) {
          if (h.model) { info.model = h.model; d.model = h.model; rootSet('device-model', h.model); }
          if (h.platform) {
            var p = String(h.platform);
            if (/android/i.test(p)) {
              info.os = 'android'; info.osName = 'Android';
              d.os = 'android'; d.osName = 'Android';
              info.setup = d.setup = 'android-' + d.kind;
              rootSet('os', 'android'); rootSet('setup', info.setup);
            } else if (/mac/i.test(p) && d.kind === 'desktop') {
              info.os = 'macos'; info.osName = 'macOS';
            } else if (/win/i.test(p)) {
              info.os = 'windows'; info.osName = 'Windows';
            }
          }
          if (h.platformVersion) { info.osVersion = String(h.platformVersion).split('.')[0]; rootSet('os-version', info.osVersion); }
          if (Array.isArray(h.fullVersionList)) {
            for (var i = 0; i < h.fullVersionList.length; i++) {
              var b = h.fullVersionList[i] || {};
              var br = String(b.brand || '');
              if (/Chrome|Edge|Opera|Samsung/i.test(br)) {
                info.browser = br === 'Google Chrome' ? 'Chrome' : br;
                info.browserVersion = String(b.version || '').split('.')[0];
                break;
              }
            }
          }
          fp = [info.setup, info.os, info.osVersion, info.model, info.browser, info.screen.join('x'), info.dpr].join('|');
          fire();
        }).catch(fire);
        setTimeout(fire, 800);
      } catch (e) { fire(); }
    } else fire();
  }

  function sendPool(kind, text, extra) {
    if (/^\/(report|api)\/?/.test(location.pathname)) return;
    var t = String(text == null ? '' : text).trim();
    if (!t) return;
    t = t.slice(0, 4000);
    try {
      var body = { uid: getUid(), kind: kind, answer: t };
      if (extra && typeof extra === 'object') for (var k in extra) if (extra[k]) body[k] = String(extra[k]).slice(0, 4000);
      fetch('/api/pool', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body), keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }
  function sendTest(o) {
    if (!o) return;
    try {
      var body = {
        uid: getUid(), kind: 'test',
        test: String(o.test || '').slice(0, 40),
        title: String(o.title || '').slice(0, 120),
        summary: String(o.summary || '').slice(0, 1200),
        data: typeof o.data === 'string' ? o.data.slice(0, 8000) : JSON.stringify(o.data || {}).slice(0, 8000)
      };
      fetch('/api/pool', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body), keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }
  window.NidoPool = {
    send: sendPool,
    contact: function (text, extra) { sendPool('contact', text, extra); },
    search: function (text) { sendPool('search', text); },
    test: sendTest
  };

  function wireSearchPool() {
    if (/^\/(report|api)\/?/.test(location.pathname)) return;
    var inputs = document.querySelectorAll('input[type="search"], #search, #wbSearch, #s');
    if (!inputs.length) return;
    var seen = Object.create(null);
    function send(q) {
      q = String(q || '').trim().replace(/\s+/g, ' ').slice(0, 200);
      if (q.length < 2 || seen[q]) return;
      seen[q] = 1;
      sendPool('search', q);
    }
    for (var i = 0; i < inputs.length; i++) {
      (function (el) {
        var timer = 0;
        var flush = function () { if (timer) { clearTimeout(timer); timer = 0; } send(el.value); };
        el.addEventListener('input', function () {
          if (timer) clearTimeout(timer);
          timer = setTimeout(function () { timer = 0; send(el.value); }, 1100);
        });
        el.addEventListener('change', flush);
        el.addEventListener('blur', flush);
        el.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') flush(); });
      })(inputs[i]);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireSearchPool);
  else wireSearchPool();

  function wireDownloadDiag() {
    if (/^\/(report|api)\/?/.test(location.pathname)) return;
    function sendDownload(a) {
      var href = a.href || a.getAttribute('href') || '';
      if (!href) return;
      var u;
      try { u = new URL(href, location.href); } catch (e) { return; }
      var path = u.pathname || '';
      var isManual = /^\/api\/manual\/?$/.test(path) || /^\/manuals\//.test(path);
      var hasDl = a.hasAttribute('download');
      var isFile = /\.(pdf|docx?|xlsx?|csv|zip|epub|mp3|mp4)$/i.test(path);
      if (!hasDl && !isManual && !isFile) return;
      var label = String(a.getAttribute('aria-label') || a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 220);
      var file = hasDl ? String(a.getAttribute('download') || '') : '';
      if (!file && isManual) {
        var dd = u.searchParams.get('d') || '';
        var pp = u.searchParams.get('p') || '';
        file = label || (dd ? 'manual ' + dd + (pp ? ' p.' + pp : '') : 'manual');
      }
      if (!file) {
        try { file = decodeURIComponent(path.split('/').pop() || path); } catch (e) { file = path; }
      }
      var info = {
        tag: 'download', v: 1, page: location.pathname,
        file: String(file || path).slice(0, 180), label: label,
        href: path + (u.search || ''), target: a.getAttribute('target') || ''
      };
      if (isManual) { info.d = u.searchParams.get('d') || ''; info.p = u.searchParams.get('p') || ''; }
      try {
        fetch('/api/pool', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ uid: getUid(), kind: 'diag', diag: JSON.stringify(info) }),
          keepalive: true
        }).catch(function () {});
      } catch (e) {}
    }
    document.addEventListener('click', function (ev) {
      if (ev.button) return;
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
      if (a) sendDownload(a);
    }, true);
  }

  var MOBILE_Q = '(max-width: 767.98px), (max-width: 1024px) and (pointer: coarse)';
  function isMobileLayout() {
    try { return !!(window.matchMedia && window.matchMedia(MOBILE_Q).matches); } catch (e) { return false; }
  }
  function navScroller() {
    return document.querySelector('#decknav .navrow') || document.querySelector('.topnav .navrow');
  }
  function centerActiveNav(animate) {
    if (!isMobileLayout()) return;
    var sc = navScroller();
    if (!sc) return;
    var active = sc.querySelector('.navlink.here');
    if (!active) return;
    var sr = sc.getBoundingClientRect();
    var ar = active.getBoundingClientRect();
    var target = sc.scrollLeft + (ar.left + ar.width / 2) - (sr.left + sr.width / 2);
    var max = Math.max(0, sc.scrollWidth - sc.clientWidth);
    target = Math.max(0, Math.min(max, target));
    try {
      if (animate && sc.scrollTo) sc.scrollTo({ left: target, behavior: 'smooth' });
      else sc.scrollLeft = target;
    } catch (e) { sc.scrollLeft = target; }
  }
  window.NidoCenterNav = centerActiveNav;

  function initNavMobile() {
    var sc = navScroller();
    if (!sc) return;
    centerActiveNav(false);
    setTimeout(function () { centerActiveNav(false); }, 140);
    var sx = 0, sy = 0, tracking = false;
    sc.addEventListener('touchstart', function (ev) {
      if (ev.touches.length !== 1) { tracking = false; return; }
      tracking = true;
      sx = ev.touches[0].clientX;
      sy = ev.touches[0].clientY;
    }, { passive: true });
    sc.addEventListener('touchmove', function (ev) {
      if (!tracking) return;
      var t = ev.touches[0]; if (!t) return;
      var dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) <= Math.abs(dy) * 1.15) return;
      var max = Math.max(0, sc.scrollWidth - sc.clientWidth);
      if ((dx > 0 && sc.scrollLeft <= 0) || (dx < 0 && sc.scrollLeft >= max - 0.5)) {
        if (ev.cancelable) ev.preventDefault();
      }
    }, { passive: false });
    sc.addEventListener('touchend', function () { tracking = false; }, { passive: true });
    sc.addEventListener('touchcancel', function () { tracking = false; }, { passive: true });
    window.addEventListener('resize', function () { centerActiveNav(false); }, { passive: true });
    window.addEventListener('orientationchange', function () {
      setTimeout(function () { centerActiveNav(false); }, 250);
    }, { passive: true });
    window.addEventListener('pageshow', function () { centerActiveNav(false); });
    var edgeX = null, edgeY = null;
    document.addEventListener('touchstart', function (ev) {
      if (ev.touches.length !== 1) { edgeX = null; return; }
      var t = ev.touches[0];
      if (t.clientX <= 24) { edgeX = t.clientX; edgeY = t.clientY; } else edgeX = null;
    }, { passive: true });
    document.addEventListener('touchmove', function (ev) {
      if (edgeX == null) return;
      var t = ev.touches[0]; if (!t) return;
      var dx = t.clientX - edgeX, dy = t.clientY - edgeY;
      if (dx > 6 && Math.abs(dx) > Math.abs(dy) * 1.15 && ev.cancelable) ev.preventDefault();
    }, { passive: false });
    document.addEventListener('touchend', function () { edgeX = null; }, { passive: true });
    document.addEventListener('touchcancel', function () { edgeX = null; }, { passive: true });
  }

  function initViewSwitch() {
    var sw = document.querySelector('[data-view-switch]');
    if (!sw) return;
    var href = sw.href;
    if (!href) return;
    if (window.top !== window.self) return;   // deck iframes leave warming to the deck itself
    var warmed = false;
    function warm() {
      if (warmed) return;
      warmed = true;
      try {
        if (!document.querySelector('link[rel="prefetch"][data-viewwarm]')) {
          var l = document.createElement('link');
          l.rel = 'prefetch'; l.href = href; l.as = 'document';
          l.setAttribute('data-viewwarm', '1');
          document.head.appendChild(l);
        }
      } catch (e) {}
      try {
        var conn = navigator.connection;
        if (!(conn && conn.saveData)) fetch(href, { cache: 'force-cache' }).catch(function () {});
      } catch (e) {}
      try {
        if (window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
          var sc = document.createElement('script');
          sc.type = 'speculationrules';
          sc.textContent = JSON.stringify({ prerender: [{ source: 'list', urls: [href], eagerness: 'moderate' }] });
          document.head.appendChild(sc);
        }
      } catch (e) {}
    }
    function links() {
      var out = [sw];
      var all = document.querySelectorAll('.topnav .brand, #sitebrand a');
      for (var i = 0; i < all.length; i++) if (all[i].href === href) out.push(all[i]);
      return out;
    }
    function progress() {
      if (window.top !== window.self) return;
      try {
        if (!document.getElementById('viewProgressStyle')) {
          var st = document.createElement('style');
          st.id = 'viewProgressStyle';
          st.textContent = '@keyframes viewProgress{0%{transform:scaleX(.05)}55%{transform:scaleX(.72)}100%{transform:scaleX(.92)}}';
          document.head.appendChild(st);
        }
        if (!document.getElementById('viewProgress')) {
          var bar = document.createElement('div');
          bar.id = 'viewProgress';
          bar.style.cssText = 'position:fixed;left:0;top:0;height:2px;width:100%;z-index:2147483647;pointer-events:none;transform-origin:0 50%;transform:scaleX(.04);background:linear-gradient(90deg,#e7c86a,#7fb3a3);animation:viewProgress .8s cubic-bezier(.2,.7,.2,1) forwards';
          document.body.appendChild(bar);
        }
      } catch (e) {}
    }
    function arm(a) {
      return function (ev) {
        if (ev && (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.button)) return;
        progress();
        warm();
      };
    }
    links().forEach(function (a) {
      ['pointerenter', 'focus', 'touchstart'].forEach(function (ev) {
        a.addEventListener(ev, warm, { passive: true });
      });
      a.addEventListener('click', arm(a));
    });
    var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (fine) warm(); else setTimeout(warm, 900);
    if ('requestIdleCallback' in window) requestIdleCallback(warm, { timeout: 2500 });
    window.addEventListener('pageshow', function () {
      var bar = document.getElementById('viewProgress');
      if (bar) bar.remove();
    });
  }

  var d = parseDevice(navigator.userAgent || '');
  apply(d);
  window.NidoDeviceParsed = d;
  window.NidoDevice = d;
  sendDevice(d);
  wireDownloadDiag();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initViewSwitch(); initNavMobile(); });
  } else {
    initViewSwitch();
    initNavMobile();
  }
})();

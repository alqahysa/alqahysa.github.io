/* Case-study page: case.html?p=<project id>
   Reads projects.json (card fields) and cases/<id>.json (long-form sections).
   Without a case file, a shorter case study is built from the projects.json fields. */
(function () {
  'use strict';

  var EN = {
    'nav.label': 'Sections', 'lang.switchLabel': 'عرض الصفحة بالعربية', 'lang.switchText': 'عربي', 'lang.switchLang': 'ar',
    'theme.toDark': 'Switch to dark mode', 'theme.toLight': 'Switch to light mode',
    'cs.back': 'All projects', 'cs.label': 'Case study', 'cs.toc': 'On this page', 'cs.repo': 'GitHub repository', 'cs.guide': 'Implementation guide',
    'cs.notFoundTitle': 'This case study could not be found.', 'cs.notFoundBody': 'The link may be out of date. Every project is listed on the home page.',
    'cs.errorTitle': 'The case study could not be loaded right now.', 'cs.errorBody': 'Please refresh in a moment.',
    'cs.enOnly': 'This case study is written in English. Section headings and labels are translated.',
    'cs.portfolio': 'Portfolio project', 'cs.professional': 'Professional work', 'cs.fictional': 'Fictional client · synthetic data',
    'cs.updated': 'Updated {d}', 'opensNewTab': '(opens in a new tab)',
    'cs.linksBody': 'The repository holds the code. The implementation guide walks through every step so the project can be rebuilt from an empty workspace.',
    'cs.archFallback': 'Data flow',
    'sec.summary': 'Executive summary', 'sec.context': 'Business context', 'sec.problem': 'Problem', 'sec.requirements': 'Requirements',
    'sec.sources': 'Data sources', 'sec.architecture': 'Architecture', 'sec.modeling': 'Data modeling', 'sec.grain': 'Grain',
    'sec.approach': 'Approach', 'sec.decisions': 'Key decisions and trade-offs', 'sec.tradeoffs': 'Alternatives and trade-offs',
    'sec.quality': 'Data quality', 'sec.security': 'Security and governance', 'sec.incremental': 'Incremental strategy',
    'sec.orchestration': 'Orchestration', 'sec.monitoring': 'Monitoring and alerting', 'sec.testing': 'Testing and reconciliation',
    'sec.cicd': 'CI/CD', 'sec.performance': 'Performance', 'sec.cost': 'Cost', 'sec.results': 'Results and limitations',
    'sec.lessons': 'Lessons learned', 'sec.future': 'Future improvements', 'sec.challenges': 'Key engineering challenges',
    'sec.stack': 'Technology stack', 'sec.links': 'Repository and implementation guide',
    'callout.note': 'Note', 'callout.limit': 'Limitation', 'callout.decision': 'Decision'
  };
  var AR = {
    'name': 'سارة أ. القحطاني', 'skip': 'انتقل إلى المحتوى الرئيسي',
    'nav.label': 'أقسام الصفحة', 'nav.projects': 'المشاريع', 'nav.skills': 'المهارات', 'nav.about': 'نبذة', 'nav.contact': 'التواصل',
    'lang.switchLabel': 'View this page in English', 'lang.switchText': 'English', 'lang.switchLang': 'en',
    'theme.toDark': 'التبديل إلى الوضع الداكن', 'theme.toLight': 'التبديل إلى الوضع الفاتح',
    'cs.loading': 'جارٍ تحميل دراسة الحالة…', 'cs.all': 'كل المشاريع',
    'cs.back': 'كل المشاريع', 'cs.label': 'دراسة حالة', 'cs.toc': 'في هذه الصفحة', 'cs.repo': 'مستودع GitHub', 'cs.guide': 'دليل التنفيذ',
    'cs.notFoundTitle': 'تعذّر العثور على دراسة الحالة.', 'cs.notFoundBody': 'قد يكون الرابط قديمًا. جميع المشاريع مُدرجة في الصفحة الرئيسية.',
    'cs.errorTitle': 'تعذّر تحميل دراسة الحالة حاليًا.', 'cs.errorBody': 'يُرجى التحديث بعد قليل.',
    'cs.enOnly': 'دراسة الحالة مكتوبة بالإنجليزية، والعناوين والتسميات مترجمة.',
    'cs.portfolio': 'مشروع ضمن ملف الأعمال', 'cs.professional': 'عمل مهني', 'cs.fictional': 'عميل افتراضي · بيانات تجريبية',
    'cs.updated': 'آخر تحديث {d}', 'opensNewTab': '(يُفتح في علامة تبويب جديدة)',
    'cs.linksBody': 'يحتوي المستودع على الكود، ويشرح دليل التنفيذ كل خطوة لإعادة بناء المشروع من مساحة عمل فارغة.',
    'cs.archFallback': 'تدفّق البيانات',
    'sec.summary': 'الملخص التنفيذي', 'sec.context': 'سياق الأعمال', 'sec.problem': 'المشكلة', 'sec.requirements': 'المتطلبات',
    'sec.sources': 'مصادر البيانات', 'sec.architecture': 'المعمارية', 'sec.modeling': 'نمذجة البيانات', 'sec.grain': 'مستوى التفصيل',
    'sec.approach': 'المنهجية', 'sec.decisions': 'القرارات الرئيسية والمفاضلات', 'sec.tradeoffs': 'البدائل والمفاضلات',
    'sec.quality': 'جودة البيانات', 'sec.security': 'الأمن والحوكمة', 'sec.incremental': 'استراتيجية التحميل التزايدي',
    'sec.orchestration': 'التنسيق والجدولة', 'sec.monitoring': 'المراقبة والتنبيهات', 'sec.testing': 'الاختبار والمطابقة',
    'sec.cicd': 'التكامل والنشر المستمران', 'sec.performance': 'الأداء', 'sec.cost': 'التكلفة', 'sec.results': 'النتائج والقيود',
    'sec.lessons': 'الدروس المستفادة', 'sec.future': 'تحسينات مستقبلية', 'sec.challenges': 'أبرز التحديات الهندسية',
    'sec.stack': 'التقنيات المستخدمة', 'sec.links': 'المستودع ودليل التنفيذ',
    'callout.note': 'ملاحظة', 'callout.limit': 'قيد', 'callout.decision': 'قرار'
  };
  var I18N = { en: EN, ar: AR };
  var state = { lang: document.documentElement.lang === 'ar' ? 'ar' : 'en', project: null, kase: null, error: null };
  var id = new URLSearchParams(location.search).get('p') || '';

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  function t(key, vars) {
    var s = I18N[state.lang][key]; if (s === undefined) s = EN[key]; if (s === undefined) s = key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k]; if (v == null || v === false) return;
      if (k === 'className') n.className = v; else if (k === 'text') n.textContent = v; else n.setAttribute(k, v);
    });
    (kids || []).forEach(function (c) { if (c != null) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function svgIcon(d, filled) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'icon'); s.setAttribute('aria-hidden', 'true');
    s.setAttribute('fill', filled ? 'currentColor' : 'none');
    if (!filled) { s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '1.8'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); }
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); s.appendChild(p);
    return s;
  }
  function str(v) { return typeof v === 'string' && v.trim() !== ''; }
  function arr(v) { return Array.isArray(v) ? v.filter(str) : (str(v) ? [v] : []); }
  function safeUrl(u) {
    if (!str(u)) return null; u = u.trim();
    if (/^https?:\/\//i.test(u)) return u;
    if (/^[a-z][a-z0-9+.-]*:/i.test(u) || u.indexOf('//') === 0) return null;
    return u;
  }
  function field(o, k) {
    if (!o) return undefined;
    if (state.lang === 'ar') { var a = o[k + '_ar']; if (str(a) || (Array.isArray(a) && a.length)) return a; }
    return o[k];
  }

  /* ---------- theme + language ---------- */
  function initTheme() {
    var root = document.documentElement, btn = document.getElementById('theme-toggle');
    function label() {
      var dark = root.getAttribute('data-theme') === 'dark';
      btn.setAttribute('aria-label', t(dark ? 'theme.toLight' : 'theme.toDark'));
      btn.setAttribute('aria-pressed', String(dark));
    }
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      store.set('theme', next); root.setAttribute('data-theme', next); label();
    });
    label();
    return label;
  }
  function captureEnglish() {
    document.querySelectorAll('[data-i18n]').forEach(function (n) {
      var k = n.getAttribute('data-i18n'); if (EN[k] === undefined) EN[k] = n.textContent.trim();
    });
  }
  function applyLanguage(lang, refreshTheme) {
    state.lang = lang;
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (n) {
      n.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':'); if (p.length === 2) n.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });
    if (refreshTheme) refreshTheme();
    if (state.project || state.error) render();
  }

  /* ---------- blocks ---------- */
  function metricsBlock() {
    var ms = (Array.isArray(state.project.metrics) ? state.project.metrics : []).filter(function (m) { return m && m.value != null && str(m.label); });
    if (!ms.length) return null;
    return el('dl', { className: 'metrics cs-metrics' }, ms.map(function (m) {
      return el('div', { className: 'metric' }, [
        el('dt', { className: 'metric-label', text: String(field(m, 'label')) }),
        el('dd', { className: 'metric-value', dir: 'ltr', text: String(m.value) })
      ]);
    }));
  }
  function block(b) {
    if (!b || typeof b !== 'object') return null;
    switch (b.type) {
      case 'p': return str(field(b, 'text')) ? el('p', { text: field(b, 'text') }) : null;
      case 'ul': case 'ol':
        var items = arr(field(b, 'items'));
        return items.length ? el(b.type, { className: 'cs-list' }, items.map(function (x) { return el('li', { text: x }); })) : null;
      case 'table':
        var head = field(b, 'head') || [], rows = field(b, 'rows') || [];
        if (!rows.length) return null;
        return el('div', { className: 'cs-scroll', tabindex: '0' }, [el('table', { className: 'cs-table' }, [
          head.length ? el('thead', null, [el('tr', null, head.map(function (h) { return el('th', { scope: 'col', text: String(h) }); }))]) : null,
          el('tbody', null, rows.map(function (r) {
            return el('tr', null, (r || []).map(function (c, i) { return el(i === 0 ? 'th' : 'td', { scope: i === 0 ? 'row' : null, dir: 'auto', text: String(c) }); }));
          }))
        ])]);
      case 'diagram':
        if (!b.spec || !window.Diagram || !Array.isArray(b.spec.nodes)) return null;
        try { return window.Diagram.flow(b.spec, {}); } catch (e) { console.error('[case] diagram', e); return null; }
      case 'callout':
        var kind = /^(note|limit|decision)$/.test(b.kind) ? b.kind : 'note';
        return el('aside', { className: 'cs-callout ' + kind }, [
          el('p', { className: 'cs-callout-title', text: field(b, 'title') || t('callout.' + kind) }),
          el('p', { text: field(b, 'text') || '' })
        ]);
      case 'metrics': return metricsBlock();
      default: return null;
    }
  }

  /* ---------- sections from projects.json only (no case file) ---------- */
  function fallbackSections(p) {
    var out = [];
    var sum = field(p, 'objective') || field(p, 'tagline');
    out.push({ key: 'summary', blocks: [{ type: 'p', text: sum }, { type: 'metrics' }] });
    if (str(field(p, 'problem'))) out.push({ key: 'problem', blocks: [{ type: 'p', text: field(p, 'problem') }] });
    if (p.architecture && Array.isArray(p.architecture.stages) && p.architecture.stages.length > 1) {
      var st = p.architecture.stages;
      out.push({ key: 'architecture', blocks: [{ type: 'diagram', spec: {
        title: t('cs.archFallback'), cols: st.length, colW: 150, gx: 36,
        nodes: st.map(function (s, i) { return { id: 'n' + i, col: i, row: 0, label: String(field(s, 'label')), sub: field(s, 'sub') || null, tone: s.tier || null, main: s.kind === 'serve' }; }),
        edges: st.slice(1).map(function (s, i) { return { from: 'n' + i, to: 'n' + (i + 1) }; })
      } }] });
    }
    if (arr(field(p, 'highlights')).length) out.push({ key: 'approach', blocks: [{ type: 'ul', items: arr(field(p, 'highlights')) }] });
    if (arr(field(p, 'challenges')).length) out.push({ key: 'challenges', blocks: [{ type: 'ul', items: arr(field(p, 'challenges')) }] });
    var res = [{ type: 'metrics' }];
    if (str(field(p, 'result'))) res.push({ type: 'p', text: field(p, 'result') });
    if (str(field(p, 'result_note'))) res.push({ type: 'callout', kind: 'limit', text: field(p, 'result_note') });
    out.push({ key: 'results', blocks: res });
    return out;
  }

  /* ---------- page ---------- */
  function notice(titleKey, bodyKey) {
    var back = el('a', { className: 'btn btn-primary', href: 'index.html#projects' }, [t('cs.back')]);
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'notice-owl'); svg.setAttribute('viewBox', '0 0 64 64'); svg.setAttribute('aria-hidden', 'true');
    var use = document.createElementNS('http://www.w3.org/2000/svg', 'use'); use.setAttribute('href', '#owl-mark'); svg.appendChild(use);
    return el('div', { className: 'container cs-notice' }, [el('div', { className: 'notice' }, [svg,
      el('h1', { className: 'cs-notice-title', text: t(titleKey) }), el('p', { text: t(bodyKey) }), el('div', { className: 'notice-actions' }, [back])])]);
  }
  var I_GH = 'M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17.3 4.5 18.3 4.8 18.3 4.8c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z';
  var I_GUIDE = 'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8M8 11h6';
  function linkBtn(href, cls, label, icon) {
    var a = el('a', { className: cls, href: href }, [icon, el('span', { text: label })]);
    if (/^https?:/i.test(href)) { a.target = '_blank'; a.rel = 'noopener'; a.appendChild(el('span', { className: 'sr-only', text: ' ' + t('opensNewTab') })); }
    return a;
  }

  function render() {
    var root = document.getElementById('case-root');
    root.replaceChildren();
    if (state.error === 'notfound') { root.appendChild(notice('cs.notFoundTitle', 'cs.notFoundBody')); document.title = t('cs.notFoundTitle'); return; }
    if (state.error) { root.appendChild(notice('cs.errorTitle', 'cs.errorBody')); return; }
    var p = state.project, k = state.kase;
    var title = String(field(p, 'title')), objective = field(p, 'objective') || field(p, 'tagline');
    var repo = safeUrl(p.repo_url), guide = safeUrl(p.guide_url);
    document.title = title + ' · ' + t('cs.label') + ' · ' + t('name');

    var back = el('a', { className: 'cs-back', href: 'index.html#project-' + String(p.id).toLowerCase().replace(/[^a-z0-9]+/g, '-') }, [
      (function () { var i = svgIcon('M19 12H5M11 6l-6 6 6 6'); i.classList.add('flip'); return i; })(), el('span', { text: t('cs.back') })]);
    var badges = el('div', { className: 'cc-meta' }, [
      el('span', { className: 'badge badge-cat', text: t('cs.label') }),
      str(field(p, 'category')) ? el('span', { className: 'badge', dir: 'auto', text: field(p, 'category') }) : null,
      el('span', { className: 'badge', text: t(p.type === 'professional' ? 'cs.professional' : 'cs.portfolio') }),
      p.fictional === true ? el('span', { className: 'badge badge-fictional', text: t('cs.fictional') }) : null
    ]);
    var facts = k && Array.isArray(k.facts) ? k.facts.filter(function (f) { return f && str(f.k) && str(f.v); }) : [];
    var actions = el('div', { className: 'cta-row' }, [
      repo ? linkBtn(repo, 'btn btn-primary', t('cs.repo'), svgIcon(I_GH, true)) : null,
      guide ? linkBtn(guide, 'btn', t('cs.guide'), svgIcon(I_GUIDE)) : null
    ]);
    var head = el('header', { className: 'cs-hero' }, [el('div', { className: 'container' }, [
      back, badges,
      el('h1', { className: 'cs-title', text: title }),
      str(objective) ? el('p', { className: 'cs-objective', text: objective }) : null,
      facts.length ? el('dl', { className: 'cs-facts' }, facts.map(function (f) {
        return el('div', null, [el('dt', { text: field(f, 'k') }), el('dd', { text: field(f, 'v') })]);
      })) : null,
      actions.childNodes.length ? actions : null
    ])]);
    root.appendChild(head);

    var sections = k && Array.isArray(k.sections) ? k.sections.slice() : fallbackSections(p);
    var stack = Array.isArray(p.stack) ? p.stack.filter(str) : (str(p.stack) ? p.stack.split(',').map(function (s) { return s.trim(); }) : []);
    if (stack.length) sections.push({ key: 'stack', _stack: stack });
    if (repo || guide) sections.push({ key: 'links', _links: true });

    var toc = el('ol', { className: 'cs-toc-list' });
    var article = el('div', { className: 'cs-article' });
    var englishOnly = false, n = 0;
    sections.forEach(function (s) {
      if (!s || !str(s.key)) return;
      var nodes = [];
      if (s._stack) nodes.push(el('ul', { className: 'tech-list' }, s._stack.map(function (x) { return el('li', { className: 'tech plain', dir: 'ltr', text: x }); })));
      else if (s._links) nodes.push(el('p', { text: t('cs.linksBody') }), actions.cloneNode(true));
      else (Array.isArray(s.blocks) ? s.blocks : []).forEach(function (b) {
        if (state.lang === 'ar' && b && (str(b.text) && !str(b.text_ar) || Array.isArray(b.items) && !b.items_ar || Array.isArray(b.rows) && !b.rows_ar)) englishOnly = true;
        var node = block(b); if (node) nodes.push(node);
      });
      if (!nodes.length) return;
      n += 1;
      var sid = 'cs-' + s.key.replace(/[^a-z0-9-]/gi, '');
      var heading = field(s, 'title') || t('sec.' + s.key);
      article.appendChild(el('section', { className: 'cs-section', id: sid, 'aria-labelledby': sid + '-h' }, [
        el('h2', { id: sid + '-h' }, [el('span', { className: 'cs-num', 'aria-hidden': 'true', text: (n < 10 ? '0' : '') + n }), el('span', { text: heading })])
      ].concat(nodes)));
      toc.appendChild(el('li', null, [el('a', { href: '#' + sid, text: heading })]));
    });

    var layout = el('div', { className: 'container cs-layout' }, [
      el('nav', { className: 'cs-toc', 'aria-label': t('cs.toc') }, [el('p', { className: 'cc-h', text: t('cs.toc') }), toc]),
      el('div', null, [
        englishOnly ? el('p', { className: 'disclosure cs-lang', text: t('cs.enOnly') }) : null,
        k && str(k.updated) ? el('p', { className: 'cs-updated', text: t('cs.updated', { d: k.updated }) }) : null,
        article
      ])
    ]);
    root.appendChild(layout);
    spy(toc);
  }

  var io = null;
  function spy(toc) {
    if (io) io.disconnect();
    if (!('IntersectionObserver' in window)) return;
    var links = {};
    toc.querySelectorAll('a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].removeAttribute('aria-current'); });
        if (links[e.target.id]) links[e.target.id].setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    Object.keys(links).forEach(function (k) { var s = document.getElementById(k); if (s) io.observe(s); });
  }

  function load() {
    fetch('projects.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (data) {
        var list = Array.isArray(data) ? data : (data && data.projects) || [];
        state.project = list.filter(function (p) { return p && p.id === id && str(p.title); })[0] || null;
        if (!state.project) { state.error = 'notfound'; return null; }
        if (!/^[a-z0-9][a-z0-9-]*$/i.test(id)) return null;
        return fetch('cases/' + id + '.json', { cache: 'no-cache' })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (c) { state.kase = c && Array.isArray(c.sections) ? c : null; })
          .catch(function () { state.kase = null; });
      })
      .catch(function (e) { console.error('[case] ' + e.message); state.error = e; })
      .then(render);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var wasAr = state.lang === 'ar';
    state.lang = 'en'; captureEnglish(); if (wasAr) state.lang = 'ar';
    var refresh = initTheme();
    document.getElementById('lang-toggle').addEventListener('click', function () {
      var next = state.lang === 'ar' ? 'en' : 'ar'; store.set('lang', next); applyLanguage(next, refresh);
    });
    var y = document.getElementById('year'); if (y) y.textContent = String(new Date().getFullYear());
    applyLanguage(state.lang, refresh);
    load();
  });
})();

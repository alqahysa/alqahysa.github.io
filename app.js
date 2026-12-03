/* Sarah A. AlQahtani · portfolio
   Plain JS, no build step. Projects come from projects.json and are rendered with textContent only. */
(function () {
  'use strict';

  var PROJECTS_URL = 'projects.json';
  var GITHUB_URL = 'https://github.com/alqahysa';
  var SVG_NS = 'http://www.w3.org/2000/svg';

  /* ---------- UI strings ----------
     English is read from the HTML itself (data-i18n nodes), so the page and the dictionary never drift.
     EN below holds only strings that JS creates. AR holds every translation. */
  var EN = {
    'nav.label': 'Sections', 'lang.switchLabel': 'عرض الصفحة بالعربية', 'lang.switchText': 'عربي', 'lang.switchLang': 'ar',
    'hero.linksLabel': 'Profiles and contact', 'hl.label': 'Highlights', 'filter.label': 'Filter projects',
    'theme.toDark': 'Switch to dark mode', 'theme.toLight': 'Switch to light mode',
    'doc.title': 'Sarah A. AlQahtani · Data Engineer | Financial Data & Cloud Architecture',
    'projects.errorTitle': 'The projects could not be loaded right now.',
    'projects.errorBody': 'Please refresh in a moment. Meanwhile, all of my work is on GitHub.',
    'projects.retry': 'Try again', 'projects.githubBtn': 'Browse my GitHub',
    'projects.emptyTitle': 'New case studies are on the way.',
    'projects.emptyBody': 'Meanwhile, you can see my latest work on GitHub.',
    'projects.showing': 'Showing {n} of {total} projects', 'filter.all': 'All',
    'card.featured': 'Featured', 'card.fictional': 'Fictional client · synthetic data', 'card.portfolio': 'Portfolio project',
    'card.professional': 'Professional work', 'card.architecture': 'Architecture', 'card.challenges': 'Key engineering challenges',
    'card.outcomes': 'Outcomes', 'card.stack': 'Technologies', 'card.evidence': 'Evidence', 'card.openEvidence': 'Open the full-size screenshot',
    'card.case': 'View Case Study', 'card.repo': 'GitHub', 'card.guide': 'Implementation guide', 'card.demo': 'Live demo',
    'card.archLabel': 'Architecture: {steps}',
    'opensNewTab': '(opens in a new tab)'
  };
  var AR = {
    'name': 'سارة أ. القحطاني',
    'skip': 'انتقل إلى المحتوى الرئيسي',
    'nav.label': 'أقسام الصفحة', 'nav.projects': 'المشاريع', 'nav.skills': 'المهارات', 'nav.about': 'نبذة', 'nav.contact': 'التواصل',
    'lang.switchLabel': 'View this page in English', 'lang.switchText': 'English', 'lang.switchLang': 'en',
    'hero.role': 'مهندسة بيانات | البيانات المالية والمعمارية السحابية',
    'hero.statement': 'أصمّم منصات بيانات موثوقة وقابلة للتتبّع، تحوّل البيانات المالية وبيانات المؤسسات المعقّدة إلى رؤى أعمال يُعتمد عليها وبيانات جاهزة للذكاء الاصطناعي.',
    'hero.exp': '7 سنوات من الخبرة في تحليل البيانات والمطابقة المالية وهندسة البيانات والاستشارات، آخرها في Deloitte للاستشارات المالية (التحقيقات الجنائية).',
    'cta.projects': 'استكشف مشاريعي', 'cta.cv': 'تحميل السيرة الذاتية', 'hero.linksLabel': 'الحسابات والتواصل',
    'hv.title': 'شعار البومة يراقب منصة بيانات',
    'hv.desc': 'خمس مراحل: أنظمة المصدر، الاستيعاب، التحقق، التحويل، التقديم. البومة متصلة بمرحلة التحقق.',
    'hv.s1': 'أنظمة المصدر', 'hv.s1s': 'ERP · أنظمة بنكية · ملفات',
    'hv.s2': 'الاستيعاب', 'hv.s2s': 'خام · إضافة فقط · مُدقَّق',
    'hv.s3': 'التحقق', 'hv.s3s': 'قواعد · مطابقة · جودة',
    'hv.s4': 'التحويل', 'hv.s4s': 'نموذج موحّد · مستوى التفصيل',
    'hv.s5': 'التقديم', 'hv.s5s': 'تقارير · نموذج دلالي · ذكاء اصطناعي',
    'hv.caption': 'كل طبقة مُتحقَّق منها، وكل رقم يمكن تتبّعه إلى مصدره.',
    'hl.label': 'أبرز المعلومات',
    'hl.1v': '7 سنوات', 'hl.1l': 'تحليلات ومطابقة وهندسة بيانات',
    'hl.2l': 'مستشارة أولى، الاستشارات المالية (التحقيقات الجنائية)',
    'hl.3v': 'مستودع الذمم المدينة', 'hl.3l': 'قُدتُه من البداية للنهاية، SQL Server ← Oracle 19c',
    'hl.4l': 'البيانات الضخمة والحوسبة السحابية',
    'hl.5v': 'DP-700 · CDMP', 'hl.5l': 'إضافة إلى PMP وPMI-CPMAI و4 شهادات أخرى',
    'projects.label': 'أعمال مختارة', 'projects.title': 'المشاريع',
    'projects.intro': 'دراسات حالة معمارية: المشكلة وقرارات التصميم والنتائج المقيسة، مع المستودع ودليل تنفيذ خطوة بخطوة لكل مشروع.',
    'projects.disclosure': 'هذه مشاريع مستقلة ضمن ملف الأعمال. العملاء افتراضيون وجميع البيانات تجريبية أو عامة، والأرقام تصف بيانات العيّنة لا أثرًا تجاريًا حقيقيًا. أعمالي مع العملاء في وظائفي سرّية، وملخّصها في قسم النبذة.',
    'projects.loading': 'جارٍ تحميل المشاريع…',
    'projects.errorTitle': 'تعذّر تحميل المشاريع حاليًا.',
    'projects.errorBody': 'يُرجى التحديث بعد قليل. وفي هذه الأثناء، تجد جميع أعمالي على GitHub.',
    'projects.retry': 'إعادة المحاولة', 'projects.githubBtn': 'تصفّح حسابي على GitHub',
    'projects.emptyTitle': 'دراسات حالة جديدة قريبًا.', 'projects.emptyBody': 'وفي هذه الأثناء، يمكنك الاطلاع على أحدث أعمالي على GitHub.',
    'projects.showing': 'عرض {n} من أصل {total} مشاريع', 'filter.label': 'تصفية المشاريع', 'filter.all': 'الكل',
    'card.featured': 'مميّز', 'card.fictional': 'عميل افتراضي · بيانات تجريبية', 'card.portfolio': 'مشروع ضمن ملف الأعمال',
    'card.professional': 'عمل مهني', 'card.architecture': 'المعمارية', 'card.challenges': 'أبرز التحديات الهندسية',
    'card.outcomes': 'النتائج', 'card.stack': 'التقنيات', 'card.evidence': 'الدليل', 'card.openEvidence': 'فتح لقطة الشاشة بالحجم الكامل',
    'card.case': 'عرض دراسة الحالة', 'card.repo': 'GitHub', 'card.guide': 'دليل التنفيذ', 'card.demo': 'عرض حي',
    'card.archLabel': 'المعمارية: {steps}',
    'skills.label': 'القدرات', 'skills.title': 'المهارات، ومصدر كلٍّ منها',
    'skills.intro': 'مُرتّبة حسب ما أستطيع تقديمه. كل بند يذكر مصدره: عمل مهني، أو مشروع في ملف الأعمال، أو دراسة وشهادة.',
    'cap.de': 'هندسة البيانات', 'cap.da': 'معمارية البيانات', 'cap.fin': 'البيانات المالية', 'cap.gov': 'الحوكمة والجودة',
    'cap.ai': 'الذكاء الاصطناعي وهندسة البيانات', 'cap.lead': 'التنفيذ وأصحاب المصلحة',
    'sk.etl': 'تصميم ETL باستخدام SSIS وSQL', 'sk.inc': 'تحميل تزايدي: علامات مائية وMERGE والتغييرات المتأخرة',
    'sk.ingest': 'استيعاب تدفّقي باستخدام Auto Loader', 'sk.orch': 'التنسيق: Data Factory وLakeflow Jobs والتنبيهات',
    'sk.mig': 'ترحيل قواعد البيانات، SQL Server ← Oracle 19c',
    'sk.medallion': 'Lakehouse بطبقات Medallion على Databricks', 'sk.star': 'تصميم النموذج النجمي واختيار مستوى التفصيل',
    'sk.dwh': 'تصميم مستودع بيانات من البداية للنهاية', 'sk.cicd': 'النشر من التطوير إلى الإنتاج عبر CI/CD', 'sk.arch': 'ممارسة معمارية البيانات',
    'sk.recon': 'منهجيات المطابقة بين المصدر والهدف', 'sk.fincrime': 'تحليلات الجرائم المالية ومراجعة الحالات الشاذة',
    'sk.ar': 'تقارير أعمار الذمم المدينة والمخصصات وDSO', 'sk.credit': 'مؤشر ائتماني: إعادة التعثّر خلال 30 يومًا',
    'sk.vat': 'ضريبة القيمة المضافة والتقويم السعودي والمقارنة بالسوق',
    'sk.dq': 'ضوابط تحقق وجودة بيانات آلية', 'sk.rca': 'مراجعة الاستثناءات وتحليل الأسباب الجذرية',
    'sk.uc': 'مخططات Unity Catalog والصلاحيات والمواقع', 'sk.mask': 'إخفاء المعرّفات كضابط خصوصية', 'sk.dmbok': 'ممارسة إدارة البيانات (DAMA-DMBOK)',
    'sk.genie': 'بيانات محوكمة للأسئلة باللغة الطبيعية (Genie)', 'sk.reco': 'نظام توصية سياقي قائم على تحليل المشاعر',
    'sk.dl': 'التعلّم العميق باستخدام Keras', 'sk.cpmai': 'إدارة مشاريع الذكاء الاصطناعي',
    'sk.ws': 'قيادة مسارات بيانات العملاء حتى التسليم', 'sk.req': 'تحويل المتطلبات إلى قواعد بيانات تقنية',
    'sk.doc': 'قواميس البيانات وخرائط المصدر إلى الهدف', 'sk.mentor': 'الإرشاد ومراجعة أعمال الزملاء',
    'ev.alrashed': 'الراشد · عمل', 'ev.both': 'المشروعان', 'ev.najd': 'مشروع نجد', 'ev.deloitte': 'Deloitte · عمل',
    'ev.workboth': 'عمل + مشاريع', 'ev.udacity': 'Udacity · دراسة', 'ev.fabric': 'مشروع Fabric', 'ev.cdmp': 'CDMP · شهادة',
    'ev.msc': 'رسالة الماجستير', 'ev.ibm': 'IBM · دراسة', 'ev.cpmai': 'PMI-CPMAI · شهادة',
    'tools.title': 'الأدوات', 'tools.area': 'المجال', 'tools.work': 'في العمل', 'tools.proj': 'في مشاريع ملف الأعمال',
    'tools.platforms': 'المنصات', 'tools.lang': 'اللغات', 'tools.db': 'قواعد البيانات', 'tools.etl': 'ETL والتنسيق',
    'tools.bi': 'ذكاء الأعمال والتقارير', 'tools.devops': 'DevOps',
    'about.label': 'نبذة', 'about.title': 'من المطابقة الجنائية إلى منصات البيانات',
    'about.p1': 'مهندسة بيانات في الظهران. بدأ عملي حيث يجب الدفاع عن كل رقم: مطابقة المصدر بالهدف، ومراجعة الاستثناءات، وتتبّع كل فرق حتى سببه الجذري.',
    'about.p2': 'في مجموعة الراشد قُدتُ مستودع بيانات الذمم المدينة من البداية للنهاية: من ترحيل SQL Server إلى Oracle 19c وخطوط SSIS، إلى تقارير شهرية آلية لكل وحدات الأعمال. وفي Deloitte للاستشارات المالية (التحقيقات الجنائية) صمّمتُ منهجيات المطابقة وضوابط الجودة الآلية في مشاريع الجرائم المالية، وبنيتُ Lakehouse بطبقات Medallion على Databricks، وقُدتُ مسارات بيانات العملاء حتى التسليم.',
    'about.p3': 'أركّز الآن على هندسة البيانات المتقدمة والذكاء الاصطناعي: منصات Lakehouse محوكمة بياناتها جاهزة للتحليل وللذكاء الاصطناعي، وموثّقة بما يكفي ليعيد غيري بناءها.',
    'about.edu': 'التعليم', 'about.certs': 'الشهادات', 'about.timeline': 'المسيرة المهنية',
    'edu.msc': 'ماجستير البيانات الضخمة والحوسبة السحابية، جامعة الإمام عبدالرحمن بن فيصل. المعدل 4.7. الرسالة: نظام توصية سياقي قائم على تحليل المشاعر.',
    'edu.bsc': 'بكالوريوس علوم الحاسب، جامعة الدمام',
    'tl.0w': '2026 · الآن', 'tl.0r': 'هندسة البيانات المتقدمة والذكاء الاصطناعي', 'tl.0o': 'ملف أعمال مستقل وشهادات مهنية',
    'tl.0d': 'دراسات حالة Lakehouse على Microsoft Fabric وAzure Databricks؛ وشهادات CDMP وPMP وPMI-CPMAI.',
    'tl.1w': 'ديسمبر 2024 – ديسمبر 2025', 'tl.1r': 'مستشارة أولى، تحليل البيانات', 'tl.1o': 'Deloitte · الاستشارات المالية (التحقيقات الجنائية)',
    'tl.1d': 'قُدتُ المطابقة واكتشاف الحالات الشاذة في مشاريع الجرائم المالية، وبنيتُ Lakehouse بطبقات Medallion على Databricks، وتولّيتُ مسار تحليلات المشتريات لوزارة حكومية حتى التسليم.',
    'tl.2w': 'يناير 2023 – نوفمبر 2024', 'tl.2r': 'مستشارة، تحليل البيانات', 'tl.2o': 'Deloitte · الاستشارات المالية (التحقيقات الجنائية)',
    'tl.2d': 'مطابقة مجموعات بيانات كبيرة وتنقيتها والتحقق منها، وأتمتة المعالجة وفحوصات التحقق بلغتَي Python وSQL.',
    'tl.3w': 'أكتوبر 2021 – يناير 2023', 'tl.3r': 'محللة بيانات أولى', 'tl.3o': 'مجموعة الراشد، الخبر',
    'tl.3d': 'قُدتُ مستودع الذمم المدينة: ترحيل SQL Server إلى Oracle 19c، ونموذج نجمي، وETL عبر SSIS، وتقارير شهرية آلية (أعمار الذمم مقابل المخصصات ومقابل DSO).',
    'tl.4w': '2016 – 2021', 'tl.4r': 'محللة بيانات', 'tl.4o': 'منجز · مجموعة المحيدب',
    'tl.4d': 'تحليل المبيعات والتنبؤ بها للإدارة، وتحليلات مبنية على احتياجات كل فريق من المعلومات. أكملتُ الماجستير في 2020.',
    'contact.title': 'لنتحدث عن منصة بياناتك',
    'contact.body': 'متاحة لأدوار ومشاريع هندسة البيانات ومعمارية البيانات. البريد الإلكتروني أسرع وسيلة للتواصل.',
    'footer.built': 'HTML وCSS وJavaScript، مستضاف على GitHub Pages.',
    'theme.toDark': 'التبديل إلى الوضع الداكن', 'theme.toLight': 'التبديل إلى الوضع الفاتح',
    'doc.title': 'سارة أ. القحطاني · مهندسة بيانات | البيانات المالية والمعمارية السحابية',
    'opensNewTab': '(يُفتح في علامة تبويب جديدة)'
  };
  var I18N = { en: EN, ar: AR };

  var state = { lang: document.documentElement.lang === 'ar' ? 'ar' : 'en', projects: null, error: null, filter: 'all' };

  /* ---------- helpers ---------- */
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  function t(key, vars) {
    var s = I18N[state.lang][key];
    if (s === undefined) s = EN[key];
    if (s === undefined) s = key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'className') node.className = v;
      else if (k === 'text') node.textContent = v;
      else node.setAttribute(k, v);
    });
    (children || []).forEach(function (c) {
      if (c === null || c === undefined) return;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }
  function svg(tag, attrs, children) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (attrs[k] === null || attrs[k] === undefined) return;
      if (k === 'text') node.textContent = attrs[k]; else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }
  function icon(d, filled) {
    return svg('svg', { class: 'icon', viewBox: '0 0 24 24', 'aria-hidden': 'true', fill: filled ? 'currentColor' : 'none',
      stroke: filled ? null : 'currentColor', 'stroke-width': filled ? null : '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
      [svg('path', { d: d })]);
  }
  function owlMark(cls) {
    return svg('svg', { class: cls || '', viewBox: '0 0 64 64', 'aria-hidden': 'true' }, [svg('use', { href: '#owl-mark' })]);
  }
  function isNonEmptyString(v) { return typeof v === 'string' && v.trim() !== ''; }
  function toStringArray(v) {
    if (Array.isArray(v)) return v.filter(isNonEmptyString).map(function (s) { return s.trim(); });
    if (isNonEmptyString(v)) return v.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    return [];
  }
  /* Only http(s) and same-site relative links are rendered. */
  function safeUrl(u) {
    if (!isNonEmptyString(u)) return null;
    u = u.trim();
    if (/^https?:\/\//i.test(u)) return u;
    if (/^[a-z][a-z0-9+.-]*:/i.test(u) || u.indexOf('//') === 0) return null;
    return u;
  }
  /* Arabic field (name_ar) when the page is in Arabic, English otherwise. */
  function field(obj, name) {
    if (!obj) return undefined;
    if (state.lang === 'ar') {
      var ar = obj[name + '_ar'];
      if (isNonEmptyString(ar) || (Array.isArray(ar) && ar.length)) return ar;
    }
    return obj[name];
  }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'project'; }

  /* ---------- theme ---------- */
  function initTheme() {
    var root = document.documentElement;
    var btn = document.getElementById('theme-toggle');
    function label() {
      var dark = root.getAttribute('data-theme') === 'dark';
      btn.setAttribute('aria-label', t(dark ? 'theme.toLight' : 'theme.toDark'));
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    }
    function apply(theme) {
      root.setAttribute('data-theme', theme);
      var meta = document.querySelectorAll('meta[name="theme-color"]');
      meta.forEach(function (m) { m.setAttribute('content', theme === 'dark' ? '#1C1719' : '#FAF8F5'); });
      label();
    }
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      store.set('theme', next);
      apply(next);
    });
    if (window.matchMedia) {
      var mq = matchMedia('(prefers-color-scheme: dark)');
      var onChange = function (e) { if (!store.get('theme')) apply(e.matches ? 'dark' : 'light'); };
      if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
    }
    label();
    return label;
  }

  /* ---------- language ---------- */
  function captureEnglish() {
    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      var k = node.getAttribute('data-i18n');
      if (EN[k] === undefined) EN[k] = node.textContent.replace(/\s+/g, ' ').trim();
    });
  }
  function applyLanguage(lang, refreshTheme) {
    state.lang = lang;
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (node) { node.textContent = t(node.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (node) {
      node.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length === 2) node.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    });
    document.title = t('doc.title');
    mirrorHero(lang === 'ar');
    if (refreshTheme) refreshTheme();
    if (state.projects || state.error) renderProjects();
  }

  /* Hero stage boxes: in Arabic, read labels from the right edge of each box (the flow itself stays top-to-bottom). */
  function mirrorHero(rtl) {
    document.querySelectorAll('.hero-visual .hv-node').forEach(function (g) {
      var w = parseFloat(g.querySelector('rect').getAttribute('width'));
      g.querySelectorAll('text').forEach(function (tx) {
        if (!tx.hasAttribute('data-x')) tx.setAttribute('data-x', tx.getAttribute('x'));
        var x0 = parseFloat(tx.getAttribute('data-x'));
        tx.setAttribute('x', rtl ? String(w - x0) : String(x0));
        tx.setAttribute('text-anchor', 'start');
        tx.setAttribute('direction', rtl ? 'rtl' : 'ltr');
      });
      var tier = g.querySelector('.hv-tier');
      if (tier) tier.setAttribute('x', rtl ? '12' : '240');
    });
    var cap = document.querySelector('.hero-visual > svg > text.hv-caption');
    if (cap) { cap.setAttribute('x', rtl ? '508' : '14'); cap.setAttribute('direction', rtl ? 'rtl' : 'ltr'); }
  }

  /* ---------- nav: mark the section in view ---------- */
  function initScrollSpy() {
    if (!('IntersectionObserver' in window)) return;
    var links = {};
    document.querySelectorAll('.nav-links a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting || !links[e.target.id]) return;
        Object.keys(links).forEach(function (k) { links[k].removeAttribute('aria-current'); });
        links[e.target.id].setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- gentle reveal (skipped for reduced motion / no IO) ---------- */
  var revealer = null;
  function reveal(node) {
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;
    if (!revealer) revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); revealer.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    node.classList.add('reveal');
    revealer.observe(node);
  }

  /* ---------- projects ---------- */
  function normalize(raw) {
    var list = Array.isArray(raw) ? raw : (raw && Array.isArray(raw.projects) ? raw.projects : null);
    if (!list) throw new Error('projects.json must be an array of projects');
    return list
      .filter(function (p) { return p && typeof p === 'object' && isNonEmptyString(p.title); })
      .map(function (p, i) {
        var c = Object.assign({}, p);
        if (!isNonEmptyString(c.id)) c.id = slug(c.title) + '-' + i;
        c._i = i;
        return c;
      })
      .sort(function (a, b) {
        if (!!b.featured !== !!a.featured) return b.featured ? 1 : -1;
        var ao = typeof a.order === 'number' ? a.order : 1e9, bo = typeof b.order === 'number' ? b.order : 1e9;
        return ao !== bo ? ao - bo : a._i - b._i;
      });
  }
  function loadProjects() {
    state.error = null;
    var status = document.getElementById('project-status');
    status.replaceChildren(el('p', { text: t('projects.loading') }));
    fetch(PROJECTS_URL, { cache: 'no-cache' })
      .then(function (res) { if (!res.ok) throw new Error('HTTP ' + res.status + ' loading ' + PROJECTS_URL); return res.text(); })
      .then(function (text) { state.projects = normalize(JSON.parse(text)); })
      .catch(function (err) { console.error('[portfolio] ' + err.message); state.error = err; })
      .then(renderProjects);
  }
  function groupKey(p) { return isNonEmptyString(p.category) ? p.category.trim() : null; }

  function notice(titleKey, bodyKey, actions) {
    return el('div', { className: 'notice' }, [
      owlMark('notice-owl'), el('h3', { text: t(titleKey) }), el('p', { text: t(bodyKey) }),
      el('div', { className: 'notice-actions' }, actions)
    ]);
  }
  function githubBtn() {
    return el('a', { className: 'btn', href: GITHUB_URL, target: '_blank', rel: 'noopener' }, [t('projects.githubBtn')]);
  }

  function renderProjects() {
    var list = document.getElementById('project-list');
    var status = document.getElementById('project-status');
    var filters = document.getElementById('project-filters');
    list.replaceChildren();
    status.replaceChildren();
    filters.hidden = true;

    if (state.error) {
      var retry = el('button', { type: 'button', className: 'btn btn-primary' }, [t('projects.retry')]);
      retry.addEventListener('click', loadProjects);
      status.appendChild(notice('projects.errorTitle', 'projects.errorBody', [retry, githubBtn()]));
      return;
    }
    if (!state.projects || !state.projects.length) {
      status.appendChild(notice('projects.emptyTitle', 'projects.emptyBody', [githubBtn()]));
      return;
    }

    // Category filters only when there is more than one category
    var keys = [], labels = {};
    state.projects.forEach(function (p) {
      var k = groupKey(p);
      if (k && keys.indexOf(k) === -1) { keys.push(k); labels[k] = String(field(p, 'category')).trim(); }
    });
    if (keys.indexOf(state.filter) === -1) state.filter = 'all';
    if (keys.length > 1) {
      filters.replaceChildren();
      ['all'].concat(keys).forEach(function (k) {
        var b = el('button', { type: 'button', className: 'filter-btn', 'aria-pressed': String(state.filter === k), dir: 'auto' },
          [k === 'all' ? t('filter.all') : labels[k]]);
        b.addEventListener('click', function () { state.filter = k; renderProjects(); });
        filters.appendChild(b);
      });
      filters.hidden = false;
    }
    var visible = state.projects.filter(function (p) { return state.filter === 'all' || groupKey(p) === state.filter; });
    if (visible.length !== state.projects.length) {
      status.appendChild(el('p', { text: t('projects.showing', { n: visible.length, total: state.projects.length }) }));
    }
    visible.forEach(function (p) {
      var card;
      try { card = buildCard(p); } catch (e) { console.error('[portfolio] could not render project "' + p.id + '"', e); return; }
      list.appendChild(card);
      reveal(card);
    });
  }

  /* ---------- architecture diagram (card) ----------
     projects.json → architecture: { stages: [{label, label_ar, sub, sub_ar, tier: bronze|silver|gold, kind: source|serve}],
                                     lanes:  [{label, label_ar, from, to, kind: boundary|control}] } */
  function archDiagram(p) {
    var a = p.architecture && typeof p.architecture === 'object' ? p.architecture : null;
    var stages = a && Array.isArray(a.stages) ? a.stages.filter(function (s) { return s && isNonEmptyString(s.label); }).slice(0, 6) : [];
    if (stages.length < 2) return null;
    var lanes = Array.isArray(a.lanes) ? a.lanes.filter(function (l) { return l && isNonEmptyString(l.label); }).slice(0, 3) : [];
    var boundary = lanes.filter(function (l) { return l.kind === 'boundary'; })[0];
    var below = lanes.filter(function (l) { return l !== boundary; });
    var W = 480, gap = 16, n = stages.length, nodeW = (W - gap * (n - 1)) / n, nodeH = 46;
    var top = boundary ? 26 : 4;
    var H = top + nodeH + (boundary ? 10 : 4) + below.length * 26 + 2;
    var mid = 'ad-arrow-' + slug(p.id);
    var x = function (i) { return i * (nodeW + gap); };
    var clampI = function (v, d) { v = parseInt(v, 10); return isNaN(v) ? d : Math.max(0, Math.min(n - 1, v)); };
    var fit = function (txt, size) { return txt.length * size * 0.6 > nodeW - 10 ? String(nodeW - 10) : null; };

    var g = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': t('card.archLabel', {
      steps: stages.map(function (s) { return field(s, 'label'); }).join(' → ') }) }, [
      svg('defs', null, [svg('marker', { id: mid, viewBox: '0 0 8 8', refX: '7', refY: '4', markerWidth: '6', markerHeight: '6', orient: 'auto' },
        [svg('path', { class: 'ad-arrow', d: 'M0 0 8 4 0 8z' })])])
    ]);
    if (boundary) {
      var bf = clampI(boundary.from, 0), bt = clampI(boundary.to, n - 1);
      g.appendChild(svg('g', { class: 'ad-lane boundary' }, [
        svg('rect', { x: x(bf) - 5, y: 4, width: x(bt) + nodeW - x(bf) + 10, height: top + nodeH + 4, rx: 6 }),
        svg('text', { x: x(bf) + 3, y: 17, text: field(boundary, 'label') })
      ]));
    }
    stages.forEach(function (s, i) {
      var label = String(field(s, 'label')), sub = field(s, 'sub');
      var cls = 'ad-node' + (s.kind === 'source' ? ' source' : '') + (s.kind === 'serve' || i === n - 1 && !s.kind ? ' serve' : '');
      var node = svg('g', { class: cls, transform: 'translate(' + x(i).toFixed(1) + ' ' + top + ')' }, [
        svg('rect', { width: nodeW.toFixed(1), height: nodeH, rx: 5 }),
        svg('text', { class: 't', x: (nodeW / 2).toFixed(1), y: 20, 'text-anchor': 'middle', textLength: fit(label, 10.5), lengthAdjust: 'spacingAndGlyphs', text: label }),
        isNonEmptyString(sub) ? svg('text', { class: 's', x: (nodeW / 2).toFixed(1), y: 34, 'text-anchor': 'middle', textLength: fit(sub, 8.5), lengthAdjust: 'spacingAndGlyphs', text: sub }) : null
      ]);
      if (/^(bronze|silver|gold)$/.test(s.tier)) node.appendChild(svg('rect', { class: 'ad-tier ' + s.tier, x: nodeW - 11, y: 5, width: 6, height: 6, rx: 1 }));
      g.appendChild(node);
      if (i < n - 1) g.appendChild(svg('path', { class: 'ad-link', d: 'M' + (x(i) + nodeW + 1).toFixed(1) + ' ' + (top + nodeH / 2) + 'H' + (x(i + 1) - 2).toFixed(1), 'marker-end': 'url(#' + mid + ')' }));
    });
    below.forEach(function (l, j) {
      var f = clampI(l.from, 0), to = clampI(l.to, n - 1), y = top + nodeH + (boundary ? 10 : 4) + j * 26 + 4;
      g.appendChild(svg('g', { class: 'ad-lane' + (l.kind === 'control' ? ' control' : '') }, [
        svg('rect', { x: x(f), y: y, width: x(to) + nodeW - x(f), height: 20, rx: 4 }),
        svg('text', { x: x(f) + 8, y: y + 13.5, text: field(l, 'label') })
      ]));
    });
    return el('figure', { className: 'cc-arch', dir: 'ltr', tabindex: '0' }, [g]);
  }

  /* Stack badges: official logo where an open-source icon exists (assets/logos/), otherwise a neutral glyph. */
  var STACK_LOGOS = {
    'python': 'python', 'git': 'git', 'github': 'githubactions', 'github actions': 'githubactions',
    'telegram': 'telegram', 'telegram bot api': 'telegram',
    'pyspark': 'apachespark', 'apache spark': 'apachespark', 'spark': 'apachespark',
    'azure': 'azure', 'adls gen2': 'azure', 'azure data lake storage': 'azure',
    'data factory': 'azuredatafactory', 'azure data factory': 'azuredatafactory',
    'databricks': 'databricks', 'azure databricks': 'databricks', 'unity catalog': 'databricks', 'auto loader': 'databricks',
    'lakeflow jobs': 'databricks', 'asset bundles': 'databricks', 'databricks asset bundles': 'databricks', 'genie': 'databricks',
    'microsoft fabric': 'microsoftfabric.png', 'fabric': 'microsoftfabric.png',
    'power bi': 'powerbi.png', 'delta lake': 'deltalake.png', 'delta': 'deltalake.png'
  };
  var GENERIC = 'M12 3 4.5 7v10L12 21l7.5-4V7z';
  function techBadge(name) {
    var key = String(name).toLowerCase().replace(/\s*\(.*\)\s*/g, ' ').trim();
    var logo = STACK_LOGOS[key], mark;
    if (logo) {
      mark = el('img', { src: 'assets/logos/' + (/\.\w+$/.test(logo) ? logo : logo + '.svg'), alt: '', width: '18', height: '18', loading: 'lazy', decoding: 'async' });
    } else {
      mark = icon(GENERIC); mark.setAttribute('class', 'generic');
    }
    return el('li', { className: 'tech', dir: 'ltr' }, [mark, el('span', { text: name })]);
  }

  function linkBtn(href, cls, label, iconNode) {
    var external = /^https?:\/\//i.test(href);
    var a = el('a', { className: cls, href: href }, [iconNode, el('span', { text: label })]);
    if (external) {
      a.target = '_blank'; a.rel = 'noopener';
      a.appendChild(el('span', { className: 'sr-only', text: ' ' + t('opensNewTab') }));
    }
    return a;
  }
  var I_GH = 'M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17.3 4.5 18.3 4.8 18.3 4.8c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z';
  var I_ARROW = 'M5 12h14M13 6l6 6-6 6';
  var I_GUIDE = 'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8M8 11h6';
  var I_DEMO = 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5';

  function buildCard(p) {
    var title = String(field(p, 'title')).trim();
    var titleId = 'project-' + slug(p.id) + '-title';
    var objective = field(p, 'objective'); if (!isNonEmptyString(objective)) objective = field(p, 'tagline');
    var category = field(p, 'category');
    var challenges = toStringArray(field(p, 'challenges'));
    if (!challenges.length) challenges = toStringArray(field(p, 'highlights'));
    challenges = challenges.slice(0, 3);
    var metrics = (Array.isArray(p.metrics) ? p.metrics : []).filter(function (m) { return m && isNonEmptyString(String(m.value || '')) && isNonEmptyString(m.label); }).slice(0, 4);
    var result = field(p, 'result'), note = field(p, 'result_note');
    var repo = safeUrl(p.repo_url), guide = safeUrl(p.guide_url), demo = safeUrl(p.demo_url);
    var caseUrl = safeUrl(p.case_url) || ('case.html?p=' + encodeURIComponent(p.id));
    var professional = p.type === 'professional';

    var meta = el('div', { className: 'cc-meta' }, [
      isNonEmptyString(category) ? el('span', { className: 'badge badge-cat', dir: 'auto', text: category.trim() }) : null,
      el('span', { className: 'badge', text: t(professional ? 'card.professional' : 'card.portfolio') }),
      p.fictional === true ? el('span', { className: 'badge badge-fictional', text: t('card.fictional') }) : null
    ]);
    var header = el('header', null, [
      meta,
      el('h3', { className: 'cc-title', id: titleId, text: title }),
      isNonEmptyString(objective) ? el('p', { className: 'cc-objective', text: objective.trim() }) : null
    ]);

    var arch = archDiagram(p);
    var archBlock = arch ? el('section', null, [el('h4', { className: 'cc-h', text: t('card.architecture') }), arch]) : null;

    var chBlock = challenges.length ? el('section', null, [
      el('h4', { className: 'cc-h', text: t('card.challenges') }),
      el('ul', { className: 'cc-challenges' }, challenges.map(function (c) { return el('li', { text: c }); }))
    ]) : null;

    var outBlock = null;
    if (metrics.length) {
      outBlock = el('section', null, [
        el('h4', { className: 'cc-h', text: t('card.outcomes') }),
        el('dl', { className: 'metrics' }, metrics.map(function (m) {
          return el('div', { className: 'metric' }, [
            el('dt', { className: 'metric-label', text: String(field(m, 'label')) }),
            el('dd', { className: 'metric-value', dir: 'ltr', text: String(m.value) })
          ]);
        })),
        isNonEmptyString(note) ? el('p', { className: 'cc-note', text: note.trim() }) : null
      ]);
    } else if (isNonEmptyString(result)) {
      outBlock = el('section', null, [el('h4', { className: 'cc-h', text: t('card.outcomes') }), el('p', { text: result.trim() }),
        isNonEmptyString(note) ? el('p', { className: 'cc-note', text: note.trim() }) : null]);
    }

    var ev = p.evidence && typeof p.evidence === 'object' ? p.evidence : null;
    var evImg = ev ? safeUrl(ev.image) : null, evBlock = null;
    if (evImg) {
      var cap = field(ev, 'caption'), alt = field(ev, 'alt') || cap || '';
      var shot = el('img', { src: evImg, alt: alt, loading: 'lazy', decoding: 'async' });
      evBlock = el('figure', { className: 'cc-evidence' }, [
        el('h4', { className: 'cc-h', text: t('card.evidence') }),
        el('a', { href: evImg, target: '_blank', rel: 'noopener', title: t('card.openEvidence') }, [shot]),
        isNonEmptyString(cap) ? el('figcaption', { text: cap.trim() }) : null
      ]);
      shot.addEventListener('error', function () { if (evBlock.parentNode) evBlock.parentNode.removeChild(evBlock); });
    }

    var stack = toStringArray(p.stack);
    var stackBlock = stack.length ? el('section', null, [
      el('h4', { className: 'cc-h', text: t('card.stack') }),
      el('ul', { className: 'tech-list' }, stack.map(techBadge))
    ]) : null;

    var guideLabel = state.lang === 'ar' && isNonEmptyString(p.guide_label_ar) ? p.guide_label_ar
      : (state.lang === 'en' && isNonEmptyString(p.guide_label) ? p.guide_label : t('card.guide'));
    var arrow = icon(I_ARROW); arrow.classList.add('flip');
    var footer = el('footer', { className: 'cc-footer' }, [
      linkBtn(caseUrl, 'btn btn-primary', t('card.case'), arrow),
      repo ? linkBtn(repo, 'btn', t('card.repo'), icon(I_GH, true)) : null,
      guide ? linkBtn(guide, 'btn-quiet', guideLabel, icon(I_GUIDE)) : null,
      demo ? linkBtn(demo, 'btn-quiet', t('card.demo'), icon(I_DEMO)) : null
    ]);
    // the case-study link should name the project for screen readers
    footer.firstChild.setAttribute('aria-describedby', titleId);

    return el('article', { className: 'case-card', id: 'project-' + slug(p.id), 'aria-labelledby': titleId },
      [header, archBlock, chBlock, outBlock, evBlock, stackBlock, footer]);
  }

  /* ---------- CV button: hidden until assets/cv.pdf exists ---------- */
  function checkCv() {
    var cv = document.getElementById('cv-link');
    if (!cv || location.protocol === 'file:') return;
    fetch(cv.getAttribute('href'), { method: 'HEAD', cache: 'no-cache' })
      .then(function (r) { if (!r.ok) cv.hidden = true; })
      .catch(function () { cv.hidden = true; });
  }

  /* ---------- boot ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    var wasAr = state.lang === 'ar';
    state.lang = 'en';
    captureEnglish();                 // HTML ships in English
    if (wasAr) state.lang = 'ar';
    var refreshTheme = initTheme();
    document.getElementById('lang-toggle').addEventListener('click', function () {
      var next = state.lang === 'ar' ? 'en' : 'ar';
      store.set('lang', next);
      applyLanguage(next, refreshTheme);
    });
    var year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
    applyLanguage(state.lang, refreshTheme);
    initScrollSpy();
    document.querySelectorAll('.cap, .timeline li').forEach(reveal);
    loadProjects();
    checkCv();
  });
})();

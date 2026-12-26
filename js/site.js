(function () {
  const cfg = window.ALTAIF;
  const page = document.body.dataset.page || 'home';
  const money = (n) => new Intl.NumberFormat('ar-IQ').format(n) + ' د.ع';
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
  const towersLabel = (count) => count === 1 ? 'برج واحد' : count === 2 ? 'برجين' : `${count} أبراج`;
  const staffLabel = (count) => count === 1 ? 'موظف واحد' : count === 2 ? 'موظفين' : `${count} موظفين`;
  const daysLabel = (count) => {
    if (count === 1) return 'يوم واحد';
    if (count === 2) return 'يومان';
    if (count >= 3 && count <= 10) return `${count} أيام`;
    return `${count} يوماً`;
  };
  const plansEndpoint = /^(localhost|127\.0\.0\.1)$/.test(location.hostname)
    ? 'https://api.altaif.app/api/v1/public/plans'
    : '/api/v1/public/plans';
  const wa = `https://wa.me/${cfg.contact.whatsapp}?text=${encodeURIComponent(cfg.contact.whatsappMessage)}`;
  const downloadIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 4v11"/><path d="m7 11 5 5 5-5"/><path d="M5 20h14"/></svg>';
  const menuIcon = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const icon = (path) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">${path}</svg>`;
  const screens = [
    {
      id: 'dashboard',
      tab: 'الرئيسية',
      kicker: 'الرئيسية',
      title: 'شبكتك بنظرة واحدة',
      text: 'تابع المشتركين، مواعيد التجديد، والملخص المالي دون دفاتر وجداول.',
      points: ['حالة المشتركين أمامك مباشرة', 'تنبيه الاشتراكات التي تنتهي قريباً', 'وارد اليوم والشهر والديون'],
      src: 'assets/screens/01-dashboard.webp',
      icon: icon('<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>')
    },
    {
      id: 'subscribers',
      tab: 'المشتركون',
      kicker: 'المشتركون',
      title: 'كل مشترك بتفاصيله',
      text: 'ابحث بسرعة، واعرف الباقة والبرج والدين وموعد الانتهاء من بطاقة واحدة.',
      points: ['بحث بالاسم أو الهاتف أو الرقم', 'فلاتر للمنتهين والمطلوبين مالياً', 'الوقت المتبقي ظاهر بوضوح'],
      src: 'assets/screens/02-subscribers.webp',
      icon: icon('<circle cx="9" cy="8" r="3.2"/><path d="M3.8 19c.6-3 2.6-4.6 5.2-4.6s4.6 1.6 5.2 4.6"/><circle cx="17" cy="9" r="2.4"/><path d="M16.2 14.6c2 .3 3.5 1.6 4 4"/>')
    },
    {
      id: 'collections',
      tab: 'التحصيل',
      kicker: 'التحصيل',
      title: 'مستحقاتك تحت المتابعة',
      text: 'اعرف المطلوب اليوم والمتأخرات، وسجّل الدفعة مع متابعة الدين السابق.',
      points: ['إجمالي المطلوب وتحصيل اليوم', 'اتصال وواتساب من بطاقة المشترك', 'استلام دفعة أو تسديد كامل'],
      src: 'assets/screens/03-collections.webp',
      icon: icon('<rect x="3.5" y="6" width="17" height="12" rx="2.4"/><path d="M3.5 10h17"/><path d="M8 14.5h3.5"/>')
    },
    {
      id: 'packages',
      tab: 'الباقات',
      kicker: 'الباقات',
      title: 'باقاتك وأرباحك بوضوح',
      text: 'سعر البيع والشراء وهامش الربح لكل باقة أمامك مباشرة.',
      points: ['إيراد تقديري وربح الاشتراكات', 'باقات نشطة وموقوفة', 'تمييز الباقة الأكثر طلباً'],
      src: 'assets/screens/04-packages.webp',
      icon: icon('<path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5z"/><path d="M12 12v8"/>')
    },
    {
      id: 'tickets',
      tab: 'الطلبات',
      kicker: 'الطلبات',
      title: 'من البلاغ إلى الحل',
      text: 'نظّم التذاكر ووجّه الفنيين وتابع المعالجة حتى إغلاق الشكوى.',
      points: ['شكاوى وتركيب في مكان واحد', 'حالات واضحة لكل طلب', 'مسار من الجديدة حتى الحل'],
      src: 'assets/screens/05-tickets.webp',
      icon: icon('<path d="M5 6h14v9.5H9L5 19z"/><path d="M8.5 10h7M8.5 13h4.5"/>')
    },
    {
      id: 'finance',
      tab: 'المالية',
      kicker: 'المالية',
      title: 'ماليتك في شاشة واحدة',
      text: 'الوارد والمصروف وصافي الفترة ونسبة التحصيل في لوحة واحدة.',
      points: ['ملخص السنة أو الشهر', 'نسبة التحصيل وعدد المسددين', 'تشغيل وتحليل للأرقام'],
      src: 'assets/screens/06-finance.webp',
      icon: icon('<path d="M4 19V9.5L12 5l8 4.5V19"/><path d="M9 19v-6h6v6"/>')
    },
    {
      id: 'towers',
      tab: 'الأبراج',
      kicker: 'الأبراج',
      title: 'أبراجك في مكان واحد',
      text: 'تابع التغطية والمشتركين والإيراد لكل برج بدون تنقل معقّد.',
      points: ['عدد الأبراج والمشتركين', 'النشطون والمنتهون لكل برج', 'الإيراد الشهري وملخص التحصيل'],
      src: 'assets/screens/07-towers.webp',
      icon: icon('<path d="M12 4v16"/><path d="M7 8.5 12 4l5 4.5"/><path d="M5.5 13h13"/><circle cx="12" cy="13" r="2.2"/>')
    },
    {
      id: 'team',
      tab: 'الفريق',
      kicker: 'الفريق',
      title: 'فريقك بصلاحيات واضحة',
      text: 'الموظفون والصلاحيات والعهدة النقدية حتى يبقى كل دينار مربوطاً بشخص محدد.',
      points: ['أدوار مثل جابٍ ومحاسب', 'عهدة مفتوحة وتصفية العهدة', 'صلاحيات مالية حسب الدور'],
      src: 'assets/screens/08-team.webp',
      icon: icon('<circle cx="12" cy="8" r="3"/><path d="M5.5 19c.8-3.2 3.2-5 6.5-5s5.7 1.8 6.5 5"/>')
    }
  ];

  const links = [
    ['features', '#features', 'الميزات'],
    ['pricing', '#pricing', 'الأسعار'],
    ['faq', '#faq', 'الأسئلة'],
    ['contact', '#contact', 'التواصل']
  ];

  const header = document.getElementById('site-header');
  const footer = document.getElementById('site-footer');

  if (header) {
    header.innerHTML = `
      <div class="wrap header-inner">
        <button class="menu-btn" type="button" aria-label="فتح القائمة" aria-expanded="false">${menuIcon}</button>
        <a class="brand" href="#top"><img src="assets/favicon.svg" alt=""><span>${cfg.name}</span></a>
        <nav class="nav" aria-label="التنقل الرئيسي">
          ${links.map(([, href, label]) => `<a href="${href}">${label}</a>`).join('')}
        </nav>
        <div class="header-actions">
          <a class="btn btn-light" href="${wa}" target="_blank" rel="noopener">واتساب</a>
          <button class="btn btn-primary btn-pulse js-download" type="button">${downloadIcon}تحميل التطبيق</button>
        </div>
      </div>`;
  }

  if (footer) {
    footer.innerHTML = `
      <div class="wrap footer-grid">
        <div>
          <div class="footer-brand"><img src="assets/favicon.svg" alt=""><strong>${cfg.name}</strong></div>
          <p>منظومة عربية لإدارة المشتركين والتحصيل والأبراج والمالية لشبكات الإنترنت.</p>
        </div>
        <div>
          <h3>المنتج</h3>
          <a href="#features">الميزات</a>
          <a href="#pricing">الأسعار</a>
          <a href="#download">تحميل التطبيق</a>
        </div>
        <div>
          <h3>المساعدة</h3>
          <a href="#faq">الأسئلة الشائعة</a>
          <a href="#contact">التواصل</a>
          <a href="#privacy">الخصوصية</a>
          <a href="#terms">الشروط</a>
        </div>
        <div>
          <h3>الدعم</h3>
          <a href="tel:${cfg.contact.phone}">${cfg.contact.phone}</a>
          <a href="${wa}" target="_blank" rel="noopener">واتساب الدعم</a>
          <a href="https://t.me/${cfg.contact.telegram}" target="_blank" rel="noopener">تيليجرام</a>
        </div>
      </div>
      <div class="wrap footer-bottom">
        <span>© ${new Date().getFullYear()} ${cfg.name} — جميع الحقوق محفوظة</span>
        <span>الأسعار المعروضة مؤقتة وقابلة للتعديل</span>
      </div>`;
  }

  const dock = document.createElement('div');
  dock.className = 'download-dock';
  dock.innerHTML = `
    <div>
      <strong>جاهز تجرّب الطيف؟</strong>
      <span>تحميل مباشر لأندرويد · تجربة <span class="js-trial-label">${daysLabel(cfg.trialDays)}</span></span>
    </div>
    <button class="btn btn-primary btn-pulse js-download" type="button">${downloadIcon}حمّل الآن</button>`;
  document.body.appendChild(dock);

  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = `
    <button class="lightbox-close" type="button" aria-label="إغلاق">×</button>
    <button class="lightbox-nav lightbox-prev" type="button" aria-label="اللقطة السابقة">‹</button>
    <img alt="">
    <button class="lightbox-nav lightbox-next" type="button" aria-label="اللقطة التالية">›</button>`;
  document.body.appendChild(lightbox);

  document.querySelectorAll('.js-download').forEach((btn) => {
    if (!btn.querySelector('svg')) btn.insertAdjacentHTML('afterbegin', downloadIcon);
    btn.classList.add('btn-pulse');
  });

  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.querySelector('.nav');
  const backdrop = document.createElement('button');
  backdrop.className = 'nav-backdrop';
  backdrop.type = 'button';
  backdrop.setAttribute('aria-label', 'إغلاق القائمة');
  document.body.appendChild(backdrop);

  let menuScrollY = 0;
  const setMenu = (open) => {
    if (!nav || nav.classList.contains('is-open') === open) return;
    nav.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-on', open);
    menuBtn?.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn?.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    menuBtn?.classList.toggle('is-open', open);
    if (open) {
      menuScrollY = window.scrollY;
      document.body.style.top = `-${menuScrollY}px`;
      document.body.classList.add('menu-open');
      return;
    }
    document.body.classList.remove('menu-open');
    document.body.style.top = '';
    window.scrollTo(0, menuScrollY);
  };

  const headerOffset = () => Math.round(header?.getBoundingClientRect().height || 78);

  const scrollToHash = (hash, instant = false) => {
    const id = decodeURIComponent((hash || '').replace(/^#/, ''));
    const behavior = instant || reduceMotion ? 'auto' : 'smooth';
    if (!id || id === 'top') {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset());
    window.scrollTo({ top, behavior });
  };

  menuBtn?.addEventListener('click', () => setMenu(!nav?.classList.contains('is-open')));
  backdrop.addEventListener('click', () => setMenu(false));
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute('href');
    if (!hash || hash === '#') return;
    event.preventDefault();
    if (nav?.classList.contains('is-open')) setMenu(false);
    if (location.hash !== hash) history.pushState(null, '', hash);
    scrollToHash(hash);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 980) setMenu(false);
  });

  const toast = document.createElement('div');
  toast.className = 'toast';
  document.body.appendChild(toast);

  const showToast = (text) => {
    toast.textContent = text;
    toast.classList.add('is-on');
    setTimeout(() => toast.classList.remove('is-on'), 3200);
  };

  async function apkExists() {
    try {
      const res = await fetch(cfg.apkFile, { method: 'HEAD' });
      return res.ok;
    } catch {
      return false;
    }
  }

  async function downloadApk(button) {
    if (button) button.setAttribute('aria-disabled', 'true');
    const ready = await apkExists();
    if (!ready) {
      showToast('ملف التطبيق سيُرفع قريباً. تواصل معنا عبر واتساب لحينها.');
      if (button) button.removeAttribute('aria-disabled');
      scrollToHash('#download');
      return;
    }
    const a = document.createElement('a');
    a.href = cfg.apkFile;
    a.download = cfg.apkDownloadName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast('بدأ تنزيل ملف التطبيق.');
    if (button) button.removeAttribute('aria-disabled');
  }

  document.querySelectorAll('.js-download').forEach((btn) => {
    btn.addEventListener('click', () => downloadApk(btn));
  });

  document.querySelectorAll('.js-version').forEach((el) => {
    el.textContent = cfg.version;
  });

  document.querySelectorAll('.js-trial').forEach((el) => {
    el.textContent = String(cfg.trialDays);
  });

  document.querySelectorAll('.js-trial-label').forEach((el) => {
    el.textContent = daysLabel(cfg.trialDays);
  });

  document.querySelectorAll('.js-phone').forEach((el) => {
    el.textContent = cfg.contact.phone;
    if (el.tagName === 'A') el.href = `tel:${cfg.contact.phone}`;
  });

  document.querySelectorAll('.js-email').forEach((el) => {
    el.textContent = cfg.contact.email;
    if (el.tagName === 'A') el.href = `mailto:${cfg.contact.email}`;
  });

  document.querySelectorAll('.js-telegram').forEach((el) => {
    el.textContent = cfg.contact.telegram;
    if (el.tagName === 'A') el.href = `https://t.me/${cfg.contact.telegram}`;
  });

  document.querySelectorAll('a[href^="tel:"]').forEach((el) => {
    el.href = `tel:${cfg.contact.phone}`;
  });

  document.querySelectorAll('a[href^="mailto:"]').forEach((el) => {
    el.href = `mailto:${cfg.contact.email}`;
  });

  document.querySelectorAll('a[href*="t.me/"]').forEach((el) => {
    el.href = `https://t.me/${cfg.contact.telegram}`;
  });

  document.querySelectorAll('.js-whatsapp').forEach((el) => {
    if (el.tagName === 'A') el.href = wa;
  });

  const fallbackPlans = () => cfg.plans.map((plan) => ({
    name: plan.name,
    blurb: plan.blurb,
    monthly: plan.monthly,
    original: null,
    discountNote: '',
    subscribers: plan.subscribers,
    towers: plan.towers,
    staff: plan.staff,
    featured: Boolean(plan.featured)
  }));

  const mapApiPlans = (plans) => plans.map((plan, index) => ({
    name: plan.name,
    blurb: plan.description || 'كل الميزات مشمولة ضمن حدود الباقة.',
    monthly: plan.monthly_price,
    original: plan.original_monthly_price,
    discountNote: plan.discount_note || '',
    subscribers: plan.subscriber_limit,
    towers: plan.tower_limit,
    staff: plan.staff_limit,
    featured: plans.length >= 3 ? index === 1 : false
  }));

  const renderPlans = (plans) => {
    const plansRoot = document.getElementById('plans');
    if (!plansRoot) return;
    plansRoot.innerHTML = plans.map((plan) => `
      <article class="plan ${plan.featured ? 'is-featured' : ''}">
        ${plan.featured ? '<span class="badge">الأكثر اختياراً</span>' : ''}
        <h3>${escapeHtml(plan.name)}</h3>
        <p>${escapeHtml(plan.blurb)}</p>
        <div class="price">
          <strong>${money(plan.monthly)}</strong>
          <span>شهرياً</span>
          ${plan.original ? `<s>${money(plan.original)}</s>` : ''}
        </div>
        ${plan.discountNote ? `<p class="plan-discount">${escapeHtml(plan.discountNote)}</p>` : ''}
        <ul>
          <li>حتى ${plan.subscribers} مشترك</li>
          <li>حتى ${towersLabel(plan.towers)}</li>
          <li>حتى ${staffLabel(plan.staff)}</li>
          <li>كل الميزات مشمولة</li>
          <li>تجربة ${daysLabel(cfg.trialDays)}</li>
        </ul>
        <a class="btn ${plan.featured ? 'btn-primary' : 'btn-dark'}" href="${wa}" target="_blank" rel="noopener">اطلب هذه الباقة</a>
      </article>`).join('');
  };

  const renderCompare = (plans) => {
    const compare = document.getElementById('compare-body');
    const compareHead = document.getElementById('compare-head');
    if (!compare || !compareHead) return;
    compareHead.innerHTML = `<th>البند</th>${plans.map((plan) => `<th>${escapeHtml(plan.name)}</th>`).join('')}`;
    const rows = [
      ['المشتركون', ...plans.map((plan) => plan.subscribers)],
      ['الأبراج', ...plans.map((plan) => plan.towers)],
      ['الموظفون', ...plans.map((plan) => plan.staff)],
      ['السعر الشهري', ...plans.map((plan) => money(plan.monthly))],
      ['كل الميزات', ...plans.map(() => '✓')],
      ['التجربة المجانية', ...plans.map(() => daysLabel(cfg.trialDays))]
    ];
    compare.innerHTML = rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('');
  };

  const applyTrialDays = (days) => {
    if (!Number.isInteger(days) || days < 1) return;
    cfg.trialDays = days;
    document.querySelectorAll('.js-trial').forEach((el) => {
      el.textContent = String(days);
    });
    document.querySelectorAll('.js-trial-label').forEach((el) => {
      el.textContent = daysLabel(days);
    });
  };

  const loadPlans = async () => {
    try {
      const response = await fetch(plansEndpoint, { headers: { Accept: 'application/json' } });
      const payload = await response.json();
      const catalog = payload?.data;
      if (!response.ok || !payload?.success || !Array.isArray(catalog?.plans) || catalog.plans.length === 0) {
        throw new Error('plans_unavailable');
      }
      applyTrialDays(catalog.trial_days);
      const plans = mapApiPlans(catalog.plans);
      renderPlans(plans);
      renderCompare(plans);
    } catch {
      const plans = fallbackPlans();
      renderPlans(plans);
      renderCompare(plans);
      const note = document.getElementById('pricing-note');
      if (note) note.textContent = 'تعذر تحديث الأسعار من المنصة الآن. المعروض نسخة احتياطية إلى حين عودة الاتصال.';
    }
  };

  loadPlans();

  const setFaqIcon = (item) => {
    const icon = item.querySelector('button span');
    if (icon) icon.textContent = item.classList.contains('is-open') ? '−' : '+';
  };

  document.querySelectorAll('.faq-item').forEach(setFaqIcon);

  document.querySelectorAll('.faq-item button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const open = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item').forEach((el) => {
        el.classList.remove('is-open');
        setFaqIcon(el);
      });
      if (!open) item.classList.add('is-open');
      setFaqIcon(item);
    });
  });

  const form = document.getElementById('contact-form');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const text = `مرحباً فريق الطيف، أنا ${data.get('name')} من ${data.get('network')}.\n${data.get('message')}`;
    window.open(`https://wa.me/${cfg.contact.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });

  const status = document.getElementById('apk-status');
  if (status) {
    apkExists().then((ready) => {
      status.textContent = ready
        ? `الملف جاهز للتنزيل · الإصدار ${cfg.version}`
        : 'ملف APK غير مرفوع بعد. بعد تزويدنا بالملف سيبدأ التحميل مباشرة من هذا الزر.';
    });
  }

  const mobileCta = document.querySelector('.mobile-cta');
  const onScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 12);
    const preview = document.getElementById('features');
    const dockAfter = preview ? preview.offsetTop + preview.offsetHeight - 80 : 420;
    const showDock = window.scrollY > dockAfter && window.innerWidth > 680;
    dock.classList.toggle('is-on', showDock);
    document.body.classList.toggle('has-dock', showDock);
    const hero = document.querySelector('.hero, .page-hero');
    const blockingCta = [...document.querySelectorAll('.js-download')].some((btn) => {
      if (btn.closest('.mobile-cta, .site-header, .download-dock')) return false;
      const box = btn.getBoundingClientRect();
      return box.bottom > 96 && box.top < window.innerHeight - 28;
    });
    const coversLower = (el) => {
      if (!el) return false;
      const box = el.getBoundingClientRect();
      return box.top < window.innerHeight - 72 && box.bottom > window.innerHeight * 0.42;
    };
    const browsingShots = [...document.querySelectorAll('.feature-story-shot')].some((shot) => coversLower(shot));
    const showMobileCta = window.innerWidth <= 680 && !blockingCta && !browsingShots && window.scrollY > Math.max(180, (hero?.offsetHeight || 320) - 120);
    mobileCta?.classList.toggle('is-on', showMobileCta);
    document.body.classList.toggle('has-mobile-cta', showMobileCta);
    const current = [...links].reverse().find(([id]) => {
      const section = document.getElementById(id);
      return section && section.getBoundingClientRect().top < 220;
    });
    nav?.querySelectorAll('a').forEach((link) => {
      link.classList.toggle('is-active', Boolean(current) && link.getAttribute('href') === `#${current[0]}`);
    });
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  const revealItems = document.querySelectorAll('.trust, .cta-band, .step, .plan, .faq-item, .contact-card');
  revealItems.forEach((el) => el.classList.add('reveal'));
  if (reduceMotion) {
    revealItems.forEach((el) => el.classList.add('is-in'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((el) => observer.observe(el));
  }

  let lightboxIndex = 0;
  const lightboxItems = screens.map((screen) => ({ src: screen.src, alt: screen.title }));

  const openLightbox = (src, alt) => {
    const img = lightbox.querySelector('img');
    const found = lightboxItems.findIndex((item) => src.includes(item.src.replace('assets/', '')) || src.endsWith(item.src));
    lightboxIndex = found >= 0 ? found : 0;
    img.src = src;
    img.alt = alt || lightboxItems[lightboxIndex].alt;
    lightbox.classList.add('is-on');
    document.body.classList.add('lightbox-open');
  };

  const showLightboxAt = (index) => {
    lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
    const item = lightboxItems[lightboxIndex];
    const img = lightbox.querySelector('img');
    img.src = item.src;
    img.alt = item.alt;
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-on');
    document.body.classList.remove('lightbox-open');
  };
  lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  lightbox.querySelector('.lightbox-prev').addEventListener('click', (event) => {
    event.stopPropagation();
    showLightboxAt(lightboxIndex + 1);
  });
  lightbox.querySelector('.lightbox-next').addEventListener('click', (event) => {
    event.stopPropagation();
    showLightboxAt(lightboxIndex - 1);
  });
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  let lightboxTouchX = 0;
  lightbox.addEventListener('touchstart', (event) => {
    lightboxTouchX = event.changedTouches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener('touchend', (event) => {
    if (!lightbox.classList.contains('is-on')) return;
    const delta = event.changedTouches[0].clientX - lightboxTouchX;
    if (Math.abs(delta) < 46) return;
    showLightboxAt(lightboxIndex + (delta < 0 ? 1 : -1));
  }, { passive: true });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
    if (!lightbox.classList.contains('is-on')) return;
    if (event.key === 'ArrowLeft') showLightboxAt(lightboxIndex + 1);
    if (event.key === 'ArrowRight') showLightboxAt(lightboxIndex - 1);
  });

  document.querySelectorAll('.shot-card').forEach((card) => {
    card.addEventListener('click', () => openLightbox(card.dataset.shot, card.dataset.alt));
  });

  document.querySelectorAll('.feature-shot img, .hero-visual img').forEach((img) => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => openLightbox(img.getAttribute('src'), img.alt));
  });

  const heroScreen = document.getElementById('hero-screen');
  const heroDots = document.getElementById('hero-dots');
  if (heroScreen && heroDots) {
    let index = 0;
    let timer;
    heroDots.innerHTML = screens.map((screen, i) => `<button type="button" aria-label="${screen.tab}" data-index="${i}"></button>`).join('');
    const paint = (next) => {
      index = next;
      const screen = screens[index];
      heroScreen.src = screen.src;
      heroScreen.alt = screen.title;
      heroDots.querySelectorAll('button').forEach((btn, i) => btn.classList.toggle('is-active', i === index));
    };
    const start = () => {
      if (reduceMotion) return;
      stop();
      timer = window.setInterval(() => paint((index + 1) % screens.length), 3200);
    };
    const stop = () => window.clearInterval(timer);
    heroDots.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        paint(Number(btn.dataset.index));
        start();
      });
    });
    document.getElementById('hero-rotator')?.addEventListener('mouseenter', stop);
    document.getElementById('hero-rotator')?.addEventListener('mouseleave', start);
    paint(0);
    start();
  }

  const heroPoster = document.getElementById('hero-poster');
  const heroRotator = document.getElementById('hero-rotator');
  if (heroPoster && heroRotator && !reduceMotion) {
    heroRotator.addEventListener('mousemove', (event) => {
      const box = heroRotator.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      heroPoster.style.transform = `rotateY(${x * -10}deg) rotateX(${y * 8}deg)`;
    });
    heroRotator.addEventListener('mouseleave', () => {
      heroPoster.style.transform = '';
    });
  }

  const featureList = document.getElementById('feature-list');
  if (featureList) {
    featureList.innerHTML = screens.map((screen, index) => `
      <article class="feature-story${index % 2 ? ' is-flip' : ''}">
        <div class="feature-story-copy">
          <div class="feature-story-meta">
            <span class="feature-index">${String(index + 1).padStart(2, '0')}</span>
            <span class="feature-chip">${screen.icon}<b>${screen.tab}</b></span>
          </div>
          <h3>${screen.title}</h3>
          <p>${screen.text}</p>
          <ul>${screen.points.map((point) => `<li>${point}</li>`).join('')}</ul>
        </div>
        <button class="feature-story-shot" type="button" data-shot="${screen.src}" data-alt="${screen.title}" aria-label="تكبير شاشة ${screen.tab}">
          <img src="${screen.src}" alt="${screen.title}" ${index === 0 ? '' : 'loading="lazy"'} />
          <span class="shot-hint">اضغط للتكبير</span>
        </button>
      </article>
    `).join('');
    featureList.querySelectorAll('.feature-story-shot').forEach((shot) => {
      shot.addEventListener('click', () => openLightbox(shot.dataset.shot, shot.dataset.alt));
    });
  }

  const legal = document.querySelector('.legal-block details');
  const openLegal = () => {
    if (!legal) return;
    if (location.hash === '#privacy' || location.hash === '#terms') legal.open = true;
  };
  openLegal();
  window.addEventListener('hashchange', () => {
    openLegal();
    scrollToHash(location.hash);
  });
  if (location.hash) {
    requestAnimationFrame(() => scrollToHash(location.hash, true));
  }

  const shotsTrack = document.getElementById('shots-track');
  if (shotsTrack) {
    const cards = [...shotsTrack.querySelectorAll('.shot-card')];
    let shotIndex = 0;
    document.querySelectorAll('.shots-arrow').forEach((btn) => {
      btn.addEventListener('click', () => {
        shotIndex = (shotIndex + Number(btn.dataset.dir) + cards.length) % cards.length;
        const card = cards[shotIndex];
        const trackBox = shotsTrack.getBoundingClientRect();
        const cardBox = card.getBoundingClientRect();
        shotsTrack.scrollBy({
          left: cardBox.left - trackBox.left,
          behavior: reduceMotion ? 'auto' : 'smooth'
        });
      });
    });
  }
})();

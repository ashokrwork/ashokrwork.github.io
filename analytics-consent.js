(() => {
  const storageKey = 'shokr-analytics-consent';
  const messages = {
    en: {
      settings: 'Privacy settings',
      title: 'Help improve this site',
      description: 'With your permission, Google Analytics measures visits and how people use this site. Google Tag Manager loads only if you accept. You can change your choice at any time using Privacy settings.',
      policy: 'Google’s privacy policy',
      accept: 'Accept analytics',
      decline: 'Decline',
      error: 'Your choice could not be saved. Check your browser storage settings and try again.'
    },
    ar: {
      settings: 'إعدادات الخصوصية',
      title: 'ساعدني في تحسين الموقع',
      description: 'بإذنك، يقيس Google Analytics الزيارات وطريقة استخدام الموقع. لن يتم تحميل Google Tag Manager إلا بعد موافقتك. يمكنك تغيير اختيارك في أي وقت من إعدادات الخصوصية.',
      policy: 'سياسة خصوصية Google',
      accept: 'الموافقة على التحليلات',
      decline: 'رفض',
      error: 'تعذّر حفظ اختيارك. تحقّق من إعدادات تخزين المتصفح وحاول مرة أخرى.'
    }
  };
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'privacy-settings-button';
  settings.setAttribute('aria-controls', 'privacy-banner');
  const banner = document.createElement('section');
  banner.className = 'privacy-banner';
  banner.id = 'privacy-banner';
  banner.setAttribute('aria-labelledby', 'privacy-title');
  banner.setAttribute('aria-describedby', 'privacy-description');
  const title = document.createElement('h2');
  title.id = 'privacy-title';
  title.tabIndex = -1;
  const description = document.createElement('p');
  description.id = 'privacy-description';
  const actions = document.createElement('div');
  actions.className = 'privacy-actions';
  const policyParagraph = document.createElement('p');
  const policy = document.createElement('a');
  policy.href = 'https://policies.google.com/privacy';
  policy.target = '_blank';
  policy.rel = 'noopener noreferrer';
  policyParagraph.append(policy);
  const accept = document.createElement('button');
  accept.type = 'button';
  accept.className = 'privacy-accept';
  const decline = document.createElement('button');
  decline.type = 'button';
  const errorMessage = document.createElement('p');
  errorMessage.className = 'privacy-error';
  errorMessage.setAttribute('role', 'alert');
  errorMessage.hidden = true;
  actions.append(accept, decline);
  banner.append(title, description, policyParagraph, actions, errorMessage);
  document.body.append(settings, banner);

  let loaded = false;
  let choice;
  let storageFailed = false;
  try {
    choice = localStorage.getItem(storageKey);
  } catch (error) {
    console.error('Could not read analytics consent:', error);
    storageFailed = true;
  }

  function translate() {
    const text = messages[document.documentElement.lang === 'ar' ? 'ar' : 'en'];
    settings.textContent = text.settings;
    title.textContent = text.title;
    description.textContent = text.description;
    policy.textContent = text.policy;
    accept.textContent = text.accept;
    decline.textContent = text.decline;
    errorMessage.textContent = text.error;
  }

  function showBanner(show) {
    banner.hidden = !show;
    settings.hidden = show;
    settings.setAttribute('aria-expanded', String(show));
  }

  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', {
      analytics_storage: 'denied', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    gtag('consent', 'update', { analytics_storage: 'granted' });
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-5LJ9QL8H';
    script.addEventListener('error', () => console.error('Google Tag Manager could not load.'));
    document.head.append(script);
  }

  function saveChoice(value) {
    try {
      localStorage.setItem(storageKey, value);
    } catch (error) {
      console.error('Could not save analytics consent:', error);
      errorMessage.hidden = false;
      return;
    }
    choice = value;
    errorMessage.hidden = true;
    if (value === 'denied' && loaded) {
      location.reload();
      return;
    }
    showBanner(false);
    settings.focus();
    if (value === 'granted') loadAnalytics();
  }

  settings.addEventListener('click', () => {
    showBanner(true);
    title.focus();
  });
  accept.addEventListener('click', () => saveChoice('granted'));
  decline.addEventListener('click', () => saveChoice('denied'));
  function syncChoice(value) {
    if (loaded && value !== 'granted') {
      location.reload();
      return;
    }
    choice = value;
    showBanner(choice !== 'granted' && choice !== 'denied');
    if (choice === 'granted') loadAnalytics();
  }
  window.addEventListener('storage', (event) => {
    if (event.key === storageKey || event.key === null) syncChoice(event.newValue);
  });
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    try {
      syncChoice(localStorage.getItem(storageKey));
    } catch (error) {
      console.error('Could not recheck analytics consent:', error);
      location.reload();
    }
  });
  new MutationObserver(translate).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  translate();
  showBanner(choice !== 'granted' && choice !== 'denied');
  if (storageFailed) errorMessage.hidden = false;
  if (choice === 'granted') loadAnalytics();
})();

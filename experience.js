const destinations = {
  about: {
    index: '01 / THE PERSON',
    title: 'The human behind the work.',
    description: 'I’m Ahmed, a Dubai-based solution engineer, architect and builder. I connect people, data and AI to make complex ideas useful.',
    facts: [
      { label: 'Curious by nature, builder at heart', text: 'My path has taken me from writing software to designing enterprise systems and helping build a fintech company.' },
      { label: 'People, data and AI', text: 'I enjoy making complex ideas clear and connecting technology to the people and decisions it serves.' },
      { label: 'Based in Dubai', text: 'My experience spans the GCC and Egypt, and I work in both Arabic and English.' }
    ],
    link: 'index.html#story',
    linkText: 'Meet Ahmed'
  },
  career: {
    index: '02 / CAREER',
    title: 'A career in motion.',
    description: 'From software engineering to enterprise architecture, fintech and solution engineering, each chapter has been about connecting ideas to impact.',
    facts: [
      { label: '2026 / Salesforce, Dubai', text: 'Senior Solution Engineer bringing data, governance and AI together through architecture and customer conversations.' },
      { label: '2025–2026 / Informatica, Dubai', text: 'Account Solution Engineer working on data management, governance, integration and customer partnerships.' },
      { label: '2022–2025 / FinFlx, Dubai', text: 'Working across product, operations and technology as Operations/Product Manager and later as CTPO and Co-Founder.' },
      { label: '2019–2022 / Gulf Business Machines, Kuwait', text: 'Digital Transformation Architect working on technical pre-sales, packaged solutions and architecture workshops.' },
      { label: '2018–2019 / Kuwait Finance House', text: 'Enterprise Data Architect working on data mapping, governance, integration and regulatory requirements.' },
      { label: '2013–2018 / Ministry of Finance, Kuwait', text: 'Senior Consultant/Architect working on enterprise workflows, analytics and technical team leadership.' },
      { label: '2006–2013 / Early career', text: 'Software development, consulting and technical leadership across Egypt, Qatar and Kuwait.' }
    ],
    link: 'index.html#journey-title',
    linkText: 'Explore the journey'
  },
  education: {
    index: '03 / EDUCATION',
    title: 'Always learning.',
    description: 'My foundation in information systems grew into a continuing curiosity about how data and AI can help people make better decisions.',
    facts: [
      { label: '2020 / AI & machine learning', text: 'Post Graduate Program in AI and Machine Learning, Texas McCombs.' },
      { label: '2005 / Information systems', text: 'Bachelor’s in Information Systems, Mansoura University.' },
      { label: 'Continuing development', text: 'Training in Azure OpenAI, Microsoft Solution Selling, data governance, integration and master data management.' },
      { label: 'Always learning', text: 'A continuing curiosity about how data, AI and thoughtful design can help people make better decisions.' }
    ],
    link: 'index.html#guide',
    linkText: 'Ask the AI guide'
  },
  skills: {
    index: '04 / EXPERTISE',
    title: 'Connecting the dots.',
    description: 'I work at the intersection of strategy and execution, bringing people together around purposeful, trustworthy technology.',
    facts: [
      { label: 'AI readiness & trust', text: 'Explore how governed data, business context and responsible design can support enterprise AI.' },
      { label: 'Data strategy & architecture', text: 'Connect governance, data quality, master data management and integration to the needs of people and systems.' },
      { label: 'Solution design & discovery', text: 'Bring stakeholders together through discovery, executive workshops, demonstrations and proofs of concept.' },
      { label: 'Technology experience', text: 'Experience includes Salesforce, MuleSoft, Informatica, Microsoft Purview, Azure OpenAI, Azure AI Search, Power BI, IBM products, SharePoint, .NET and SQL Server.' }
    ],
    link: 'index.html#services',
    linkText: 'See how I can help'
  },
  work: {
    index: '05 / SELECTED WORK',
    title: 'Ideas with intent.',
    description: 'A selection of perspectives on enterprise AI, data protection and the founder’s journey from idea to impact.',
    facts: [
      { label: 'Enterprise AI / 2026', text: 'Contributing to an AI analytics agent grounded in governed metadata, certified metrics and business context.', href: 'https://www.linkedin.com/pulse/from-ai-experimentation-enterprise-trust-ahmed-shokr-bpkvf', linkText: 'Read the enterprise AI article' },
      { label: 'Data & trust / 2025', text: 'Exploring how data architecture and protection meet across the lifecycle, from creation and use to retention and deletion.', href: 'https://www.linkedin.com/pulse/data-protection-officer-architect-ahmed-shokr-e8lmf', linkText: 'Read the data lifecycle article' },
      { label: 'Fintech / FinFlx', text: 'Bringing product, technology and a founder’s perspective to digital workplace savings for smaller businesses.', href: 'https://www.ycombinator.com/companies/finflx', linkText: 'Explore FinFlx on Y Combinator' }
    ],
    link: 'index.html#work',
    linkText: 'Explore the stories'
  }
};

const arabicDestinations = {
  about: {
    index: '01 / من أنا',
    title: 'الإنسان وراء العمل.',
    description: 'أنا أحمد، مهندس حلول ومعماري وبنّاء مقيم في دبي. أربط بين الناس والبيانات والذكاء الاصطناعي لتحويل الأفكار المعقدة إلى حلول مفيدة.',
    facts: [
      { label: 'فضولي بطبعي، وبنّاء بشغفي', text: 'انتقلت في رحلتي من كتابة البرمجيات إلى تصميم الأنظمة المؤسسية والمساعدة في بناء شركة تقنية مالية.' },
      { label: 'الناس والبيانات والذكاء الاصطناعي', text: 'أستمتع بتبسيط الأفكار المعقدة وربط التكنولوجيا بالناس والقرارات التي تخدمها.' },
      { label: 'مقيم في دبي', text: 'تمتد خبرتي عبر دول الخليج ومصر، وأعمل باللغتين العربية والإنجليزية.' }
    ],
    link: 'ar/index.html#story', linkText: 'تعرّف على أحمد'
  },
  career: {
    index: '02 / المسيرة المهنية',
    title: 'مسيرة متجددة.',
    description: 'من هندسة البرمجيات إلى المعمارية المؤسسية والتقنية المالية وهندسة الحلول، تمحورت كل مرحلة حول ربط الأفكار بالأثر.',
    facts: [
      { label: '2026 / Salesforce، دبي', text: 'مهندس حلول أول يجمع البيانات والحوكمة والذكاء الاصطناعي من خلال المعمارية والحوار مع العملاء.' },
      { label: '2025–2026 / Informatica، دبي', text: 'مهندس حلول للحسابات يعمل على إدارة البيانات والحوكمة والتكامل والشراكات مع العملاء.' },
      { label: '2022–2025 / FinFlx، دبي', text: 'عملت في المنتج والعمليات والتكنولوجيا مديرًا للعمليات والمنتج، ثم مديرًا للتقنية والمنتج وشريكًا مؤسسًا.' },
      { label: '2019–2022 / Gulf Business Machines، الكويت', text: 'معماري تحول رقمي في المبيعات التقنية والحلول الجاهزة وورش العمل المعمارية.' },
      { label: '2018–2019 / بيت التمويل الكويتي', text: 'معماري بيانات مؤسسية يعمل على مواءمة البيانات والحوكمة والتكامل والمتطلبات التنظيمية.' },
      { label: '2013–2018 / وزارة المالية، الكويت', text: 'استشاري ومعماري أول يعمل على سير العمل المؤسسي والتحليلات وقيادة الفرق التقنية.' },
      { label: '2006–2013 / بداية المسيرة', text: 'تطوير البرمجيات والاستشارات والقيادة التقنية في مصر وقطر والكويت.' }
    ],
    link: 'ar/index.html#journey-title', linkText: 'استكشف المسيرة'
  },
  education: {
    index: '03 / التعليم',
    title: 'التعلّم مستمر.',
    description: 'تطورت دراستي لنظم المعلومات إلى فضول مستمر حول دور البيانات والذكاء الاصطناعي في مساعدة الناس على اتخاذ قرارات أفضل.',
    facts: [
      { label: '2020 / الذكاء الاصطناعي وتعلّم الآلة', text: 'برنامج دراسات عليا في الذكاء الاصطناعي وتعلّم الآلة من Texas McCombs.' },
      { label: '2005 / نظم المعلومات', text: 'بكالوريوس نظم المعلومات، جامعة المنصورة.' },
      { label: 'التطوير المستمر', text: 'تدريب في Azure OpenAI وMicrosoft Solution Selling وحوكمة البيانات والتكامل وإدارة البيانات الرئيسية.' },
      { label: 'التعلّم المستمر', text: 'فضول دائم حول كيف تساعد البيانات والذكاء الاصطناعي والتصميم المدروس الناس على اتخاذ قرارات أفضل.' }
    ],
    link: 'ar/index.html#story', linkText: 'المزيد عن رحلتي'
  },
  skills: {
    index: '04 / الخبرات',
    title: 'ربط الأفكار ببعضها.',
    description: 'أعمل عند تقاطع الاستراتيجية والتنفيذ، وأجمع الناس حول تكنولوجيا هادفة وجديرة بالثقة.',
    facts: [
      { label: 'الجاهزية للذكاء الاصطناعي والثقة', text: 'استكشاف دور البيانات المحكومة وسياق الأعمال والتصميم المسؤول في دعم الذكاء الاصطناعي المؤسسي.' },
      { label: 'استراتيجية البيانات ومعماريتها', text: 'ربط الحوكمة وجودة البيانات وإدارة البيانات الرئيسية والتكامل باحتياجات الناس والأنظمة.' },
      { label: 'تصميم الحلول واستكشاف الاحتياجات', text: 'جمع أصحاب المصلحة عبر استكشاف الاحتياجات وورش العمل التنفيذية والعروض وإثبات المفهوم.' },
      { label: 'الخبرة التقنية', text: 'تشمل الخبرة Salesforce وMuleSoft وInformatica وMicrosoft Purview وAzure OpenAI وAzure AI Search وPower BI ومنتجات IBM وSharePoint و.NET وSQL Server.' }
    ],
    link: 'ar/index.html#services', linkText: 'اكتشف كيف أساعد'
  },
  work: {
    index: '05 / أعمال مختارة',
    title: 'أفكار هادفة.',
    description: 'مجموعة من الرؤى حول الذكاء الاصطناعي المؤسسي وحماية البيانات ورحلة المؤسس من الفكرة إلى الأثر.',
    facts: [
      { label: 'الذكاء الاصطناعي المؤسسي / 2026', text: 'المساهمة في وكيل تحليلات ذكي يستند إلى بيانات وصفية محكومة ومقاييس معتمدة وسياق الأعمال.', href: destinations.work.facts[0].href, linkText: 'اقرأ مقال الذكاء الاصطناعي المؤسسي (بالإنجليزية)' },
      { label: 'البيانات والثقة / 2025', text: 'استكشاف العلاقة بين معمارية البيانات وحمايتها عبر دورة حياتها، من الإنشاء والاستخدام إلى الاحتفاظ والحذف.', href: destinations.work.facts[1].href, linkText: 'اقرأ مقال دورة حياة البيانات (بالإنجليزية)' },
      { label: 'التقنية المالية / FinFlx', text: 'الجمع بين المنتج والتكنولوجيا ورؤية المؤسس لتقديم حلول ادخار رقمية للعاملين في الشركات الصغيرة.', href: destinations.work.facts[2].href, linkText: 'استكشف FinFlx على Y Combinator (بالإنجليزية)' }
    ],
    link: 'ar/index.html#work', linkText: 'استكشف الأعمال'
  }
};

const messages = {
  loading: ['Loading the office…', 'جارٍ تحميل المكتب…'],
  ready: ['3D OFFICE / SELECT AN OBJECT OR DESTINATION', 'المكتب ثلاثي الأبعاد / اختر عنصرًا أو وجهة'],
  materials: ['Some office materials could not load; navigation remains available.', 'تعذّر تحميل بعض خامات المكتب؛ لا يزال التنقل متاحًا.'],
  furniture: ['Some furniture could not load; navigation remains available.', 'تعذّر تحميل بعض الأثاث؛ لا يزال التنقل متاحًا.'],
  avatarLoading: ['Loading the 3D avatar…', 'جارٍ تحميل الشخصية ثلاثية الأبعاد…'],
  avatarFallback: ['Avatar unavailable; showing a temporary representation.', 'تعذّر تحميل الشخصية؛ يظهر تمثيل مؤقت بدلًا منها.'],
  avatarServer: ['Avatar unavailable; use a web server to view the 3D model.', 'تعذّر تحميل الشخصية؛ استخدم خادم ويب لعرض النموذج ثلاثي الأبعاد.'],
  interrupted: ['3D view interrupted. Use the destinations below to explore.', 'توقف العرض ثلاثي الأبعاد. استخدم الوجهات أدناه للاستكشاف.'],
  server: ['Detailed furniture and avatar unavailable. Use a web server to view the full office.', 'الأثاث التفصيلي والشخصية غير متاحين. استخدم خادم ويب لعرض المكتب كاملًا.'],
  unavailable: ['3D view unavailable. Use the destinations below to explore.', 'العرض ثلاثي الأبعاد غير متاح. استخدم الوجهات أدناه للاستكشاف.']
};
const markerLabels = {
  about: ['THE PERSON', 'من أنا'], career: ['CAREER', 'المسيرة'],
  education: ['EDUCATION', 'التعليم'], skills: ['SKILLS + AI', 'المهارات والذكاء الاصطناعي'],
  work: ['SELECTED WORK', 'أعمال مختارة']
};
let language = new URLSearchParams(location.search).get('lang') === 'ar' ? 'ar' : 'en';
let statusMessage = 'loading';
let avatarMessage = 'avatarLoading';
const translatedText = [...document.querySelectorAll('[data-ar]')].map((element) => [element, element.textContent]);

const canvas = document.getElementById('scene');
const sceneWrap = document.querySelector('.scene-wrap');
const sceneLoading = document.getElementById('scene-loading');
const status = document.getElementById('scene-status');
const intro = document.getElementById('scene-intro');
const detail = document.getElementById('detail');
const travelNotice = document.getElementById('travel-notice');
const buttons = [...document.querySelectorAll('[data-destination]')];
const markers = document.getElementById('markers');
const avatarNote = document.getElementById('avatar-note');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let sceneController;
let selected = null;
let lastButton = null;

function translateMessage(key) {
  return messages[key][language === 'ar' ? 1 : 0];
}

function setStatus(key) {
  statusMessage = key;
  status.textContent = translateMessage(key);
}

function setAvatarNote(key) {
  avatarMessage = key;
  avatarNote.textContent = translateMessage(key);
}

function renderDestination(key) {
  const content = (language === 'ar' ? arabicDestinations : destinations)[key];
  document.getElementById('detail-index').textContent = content.index;
  document.getElementById('detail-title').textContent = content.title;
  document.getElementById('detail-portrait').hidden = key !== 'about';
  document.getElementById('detail-description').textContent = content.description;
  const list = document.getElementById('detail-list');
  list.replaceChildren(...content.facts.map((fact) => {
    const item = document.createElement('li');
    const label = document.createElement('strong');
    label.textContent = fact.label;
    const text = document.createElement('p');
    text.textContent = fact.text;
    item.append(label, text);
    if (fact.href) {
      const link = document.createElement('a');
      link.href = fact.href;
      link.textContent = `${fact.linkText} ↗`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      item.append(link);
    }
    return item;
  }));
  const link = document.getElementById('detail-link');
  link.replaceChildren(document.createTextNode(`${content.linkText} `));
  const arrow = document.createElement('span');
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = '↗';
  link.append(arrow);
  link.href = content.link;
}

function updateTravelNotice() {
  if (!travelNotice.hidden && selected) {
    travelNotice.textContent = language === 'ar'
      ? `جارٍ الانتقال إلى ${markerLabels[selected][1]}…`
      : `Moving to ${markerLabels[selected][0]}…`;
  }
}

function showDestination() {
  if (!selected) return;
  travelNotice.hidden = true;
  detail.hidden = false;
  const active = document.activeElement;
  if (active === document.body || active === lastButton || active.classList.contains('marker') ||
      active === document.getElementById('detail-title')) {
    document.getElementById('detail-title').focus({ preventScroll: true });
  }
}

function selectDestination(key, source) {
  if (!destinations[key]) return;
  selected = key;
  lastButton = source || buttons.find((button) => button.dataset.destination === key);
  renderDestination(key);
  buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.destination === key)));
  intro.hidden = true;
  detail.hidden = true;
  sceneWrap.classList.add('is-focused');
  detail.scrollTop = 0;
  if (sceneController && !sceneWrap.classList.contains('is-loading') && !reducedMotion.matches) {
    travelNotice.hidden = false;
    updateTravelNotice();
    sceneController.focus(key, showDestination);
  } else {
    if (sceneController) sceneController.focus(key);
    showDestination();
  }
}

function applyLanguage() {
  const arabic = language === 'ar';
  document.documentElement.lang = language;
  document.documentElement.dir = arabic ? 'rtl' : 'ltr';
  document.title = arabic ? 'أحمد شكر — المكتب التفاعلي' : 'Ahmed Shokr — The Interactive Office';
  document.querySelector('meta[name="description"]').content = arabic
    ? 'استكشف مسيرة أحمد شكر ومهاراته وتعليمه وأعماله في مكتب تفاعلي ثلاثي الأبعاد.'
    : "Explore Ahmed Shokr's career, skills, education and work in an interactive 3D office.";
  translatedText.forEach(([element, english]) => { element.textContent = arabic ? element.dataset.ar : english; });
  const switcher = document.querySelector('.experience-language');
  switcher.textContent = arabic ? 'English' : 'العربية';
  switcher.lang = arabic ? 'en' : 'ar';
  switcher.setAttribute('aria-label', arabic ? 'Read the interactive office in English' : 'اقرأ المكتب التفاعلي بالعربية');
  document.querySelector('.brand').href = arabic ? 'ar/index.html' : 'index.html';
  document.querySelector('.brand').setAttribute('aria-label', arabic ? 'أحمد شكر، الموقع التقليدي' : 'Ahmed Shokr, traditional website');
  document.querySelector('.classic-link').href = arabic ? 'ar/index.html' : 'index.html';
  document.querySelector('.detail-close').setAttribute('aria-label', arabic ? 'العودة إلى المكتب' : 'Back to office');
  document.getElementById('explore').setAttribute('aria-label', arabic ? 'استكشف المكتب' : 'Explore the office');
  document.getElementById('detail-portrait').alt = arabic ? 'أحمد شكر' : 'Ahmed Shokr';
  setStatus(statusMessage);
  setAvatarNote(avatarMessage);
  if (selected) renderDestination(selected);
  updateTravelNotice();
  if (sceneController) sceneController.translate();
}

document.querySelector('.experience-language').addEventListener('click', () => {
  language = language === 'ar' ? 'en' : 'ar';
  try {
    sessionStorage.setItem('office-return-language', language);
  } catch (error) {
    console.warn('Could not remember the office language for browser navigation:', error);
  }
  const url = new URL(location.href);
  url.searchParams.set('lang', language);
  history.replaceState(history.state, '', url);
  applyLanguage();
});
applyLanguage();

function closeDestination() {
  if (!selected) return;
  selected = null;
  travelNotice.hidden = true;
  detail.hidden = true;
  intro.hidden = false;
  sceneWrap.classList.remove('is-focused');
  buttons.forEach((button) => button.setAttribute('aria-pressed', 'false'));
  if (sceneController) sceneController.reset();
  if (lastButton) lastButton.focus();
}

buttons.forEach((button) => {
  button.addEventListener('click', () => selectDestination(button.dataset.destination, button));
});
document.querySelector('.detail-close').addEventListener('click', closeDestination);
document.querySelector('.back-button').addEventListener('click', closeDestination);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeDestination();
});

function createOffice(THREE) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x101e2c, 14, 34);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  const defaultPosition = new THREE.Vector3(3.5, 2.4, 7.0);
  const defaultTarget = new THREE.Vector3(-0.2, 1.2, -1.0);
  camera.position.copy(defaultPosition);
  const cameraTarget = defaultTarget.clone();
  let cameraTransition = null;
  scene.add(new THREE.HemisphereLight(0xc4e4f2, 0x554331, 1.2));
  const keyLight = new THREE.DirectionalLight(0xffe6c6, 2.2);
  keyLight.position.set(-5, 9, 5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.left = -9;
  keyLight.shadow.camera.right = 9;
  keyLight.shadow.camera.top = 9;
  keyLight.shadow.camera.bottom = -9;
  keyLight.shadow.normalBias = 0.025;
  scene.add(keyLight);
  const accentLight = new THREE.PointLight(0x52e6cb, 7, 12);
  accentLight.position.set(-4, 4, 2);
  scene.add(accentLight);
  const violetLight = new THREE.PointLight(0x8984ff, 8, 12);
  violetLight.position.set(5, 4, -2);
  scene.add(violetLight);

  const material = (color, options = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.65, metalness: 0.2, ...options });
  const dark = material(0x263542);
  const charcoal = material(0x16212b);
  const metal = material(0x637581, { metalness: 0.65, roughness: 0.35 });
  const mint = material(0x84ffdf, { emissive: 0x2aaf99, emissiveIntensity: 0.9 });
  const violet = material(0x9a9cff, { emissive: 0x5953d3, emissiveIntensity: 0.9 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x5ccbbf, emissive: 0x174f50, emissiveIntensity: 0.7, metalness: 0.2, roughness: 0.25, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
  const loadingManager = new THREE.LoadingManager();
  const textureLoader = new THREE.TextureLoader(loadingManager);
  function loadTexture(path, repeatX, repeatY, colorTexture = false) {
    const texture = textureLoader.load(path, undefined, undefined, () => {
      setStatus('materials');
      console.error(`Unable to load office texture: ${path}`);
    });
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(repeatX, repeatY);
    texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
    if (colorTexture) texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }
  const floorMaterial = material(0x9d8b7b, {
    map: loadTexture('office-assets/wood-floor.jpg', 3, 3, true),
    normalMap: loadTexture('office-assets/wood-floor-normal.jpg', 3, 3),
    normalScale: new THREE.Vector2(0.35, 0.35),
    roughness: 0.78,
    metalness: 0
  });
  const wallMaterial = material(0xa6a7a1, {
    map: loadTexture('office-assets/plaster.jpg', 2, 1, true),
    roughness: 1,
    metalness: 0
  });
  const deskMaterial = material(0xa78a6d, {
    map: loadTexture('office-assets/wood-floor.jpg', 1, 1, true),
    roughness: 0.58,
    metalness: 0
  });
  const objects = [];
  const anchors = {};
  const animated = [];

  function box(parent, width, height, depth, mat, x, y, z) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function sphere(parent, radius, mat, x, y, z) {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 24, 16), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function cylinder(parent, radiusTop, radiusBottom, height, mat, x, y, z) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radiusTop, radiusBottom, height, 24), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function hotspot(key, position, viewPosition, viewTarget) {
    const group = new THREE.Group();
    group.position.set(...position);
    group.userData.destination = key;
    scene.add(group);
    objects.push(group);
    const marker = document.createElement('button');
    marker.className = 'marker';
    marker.type = 'button';
    marker.tabIndex = -1;
    marker.textContent = markerLabels[key][language === 'ar' ? 1 : 0];
    marker.addEventListener('click', () => selectDestination(key));
    markers.append(marker);
    anchors[key] = { group, marker, markerWidth: marker.offsetWidth, position: new THREE.Vector3(...viewPosition), target: new THREE.Vector3(...viewTarget) };
    return group;
  }
  const panelTranslations = {
    '02 / THE JOURNEY': ['02 / الرحلة', 'مسيرة متجددة', '2006 / البرمجيات', '2022 / مؤسس', 'اليوم / هندسة الحلول'],
    '03 / ALWAYS LEARNING': ['03 / التعلّم المستمر', 'التعليم', 'الذكاء الاصطناعي وتعلّم الآلة', 'نظم المعلومات', 'الفضول / الاستمرار'],
    'THE WORKSPACE': ['مساحة العمل', 'البيانات / الذكاء الاصطناعي', 'تصميم هادف']
  };
  const panelRefreshers = [];
  function textPanel(parent, lines, width, height, x, y, z, color = '#9bffe9') {
    const surface = document.createElement('canvas');
    surface.width = 1024;
    surface.height = 512;
    const ctx = surface.getContext('2d');
    const texture = new THREE.CanvasTexture(surface);
    texture.colorSpace = THREE.SRGBColorSpace;
    function redraw() {
      const arabic = language === 'ar';
      const content = arabic ? panelTranslations[lines[0]] : lines;
      ctx.direction = arabic ? 'rtl' : 'ltr';
      ctx.textAlign = arabic ? 'right' : 'left';
      const textX = arabic ? 966 : 58;
      ctx.fillStyle = '#0c2430';
      ctx.fillRect(0, 0, surface.width, surface.height);
      ctx.strokeStyle = '#397e7d';
      ctx.lineWidth = 3;
      ctx.strokeRect(12, 12, 1000, 488);
      ctx.fillStyle = color;
      ctx.font = 'bold 32px Arial';
      ctx.fillText(content[0], textX, 76, 900);
      ctx.fillStyle = '#d7f6f1';
      ctx.font = 'bold 54px Arial';
      ctx.fillText(content[1], textX, 160, 900);
      ctx.font = '26px Arial';
      ctx.fillStyle = '#8badb3';
      content.slice(2).forEach((line, index) => ctx.fillText(line, textX, 245 + index * 52, 900));
      for (let i = 0; i < 10; i += 1) {
        ctx.fillStyle = i % 3 === 0 ? '#6fe9d3' : '#275b61';
        ctx.fillRect(60 + i * 87, 430 - (i % 4) * 20, 52, 24 + (i % 4) * 20);
      }
      texture.needsUpdate = true;
    }
    panelRefreshers.push(redraw);
    redraw();
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial({ map: texture }));
    panel.position.set(x, y, z);
    parent.add(panel);
    return panel;
  }

  // Open-sided room, so the interior and its destinations remain visible.
  box(scene, 12, 0.3, 9, charcoal, 0, -0.17, 0);
  box(scene, 11.6, 0.06, 8.6, floorMaterial, 0, 0, 0);
  box(scene, 12, 5.5, 0.25, charcoal, 0, 2.6, -4.5);
  box(scene, 0.18, 5.5, 9, wallMaterial, -5.9, 2.6, 0);
  box(scene, 11.5, 0.12, 0.13, metal, 0, 4.7, -4.32);
  box(scene, 11.5, 0.14, 0.15, charcoal, 0, 0.18, -4.32);
  const windowView = loadTexture('office-assets/window-view.jpg', 1, 0.64, true);
  windowView.offset.y = 0.28;
  textureLoader.load('office-assets/window-view.jpg', (texture) => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.mapping = THREE.EquirectangularReflectionMapping;
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromEquirectangular(texture).texture;
    texture.dispose();
    pmrem.dispose();
  }, undefined, (error) => {
    console.error('Unable to load office environment lighting:', error);
    setStatus('materials');
  });
  const windowMaterial = new THREE.MeshBasicMaterial({ map: windowView, color: 0x829eaa });
  const windowPane = new THREE.Mesh(new THREE.PlaneGeometry(11.5, 4.2), windowMaterial);
  windowPane.position.set(0, 2.45, -4.31);
  scene.add(windowPane);
  for (let x = -5; x <= 5; x += 2) box(scene, 0.09, 4.2, 0.12, metal, x, 2.45, -4.22);
  box(scene, 11.5, 0.08, 0.12, metal, 0, 1.2, -4.2);
  const ceilingLight = material(0xffe8c2, { emissive: 0xffc880, emissiveIntensity: 1.4 });
  box(scene, 3.6, 0.05, 0.12, ceilingLight, -1.4, 5.2, -1.5);
  box(scene, 3.6, 0.05, 0.12, ceilingLight, 2.4, 5.2, -1.5);
  const career = hotspot('career', [-3.6, 0, -3.95], [-2.4, 3.0, 2.2], [-3.6, 2.25, -3.9]);
  box(career, 2.5, 2.05, 0.18, metal, 0, 2.35, 0);
  textPanel(career, ['02 / THE JOURNEY', 'CAREER IN MOTION', '2006   /   SOFTWARE', '2022   /   FOUNDER', 'NOW     /   SOLUTION ENGINEERING'], 2.28, 1.82, 0, 2.35, 0.1);

  const education = hotspot('education', [3.6, 0, -3.95], [3.9, 3.1, 2.0], [3.6, 2.35, -3.9]);
  box(education, 2.5, 2.05, 0.18, metal, 0, 2.35, 0);
  textPanel(education, ['03 / ALWAYS LEARNING', 'EDUCATION', 'AI & MACHINE LEARNING', 'INFORMATION SYSTEMS', 'CURIOSITY / CONTINUOUS'], 2.28, 1.82, 0, 2.35, 0.1, '#b8bcff');

  // Floating hologram and desk.
  const skills = hotspot('skills', [-0.5, 0, -1.75], [1.5, 3.4, 4.2], [-0.5, 1.8, -1.75]);
  cylinder(skills, 0.75, 0.85, 0.2, metal, 0, 1.25, 0);
  cylinder(skills, 0.45, 0.45, 0.1, mint, 0, 1.38, 0);
  const holo = new THREE.Group();
  holo.position.set(0, 2.05, 0);
  skills.add(holo);
  const crystal = new THREE.Mesh(new THREE.IcosahedronGeometry(0.52, 1), new THREE.MeshStandardMaterial({ color: 0x83ffea, emissive: 0x36b8ac, emissiveIntensity: 1.6, wireframe: true }));
  holo.add(crystal);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.83, 0.025, 8, 64), mint);
  ring.rotation.x = Math.PI / 2.6;
  holo.add(ring);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.69, 0.015, 8, 64), violet);
  ring2.rotation.y = Math.PI / 2;
  holo.add(ring2);
  animated.push(holo);
  box(scene, 4.7, 0.12, 1.8, deskMaterial, 0.45, 1.05, -1.25);
  box(scene, 0.12, 1.03, 1.5, metal, -1.7, 0.53, -1.25);
  box(scene, 0.12, 1.03, 1.5, metal, 2.6, 0.53, -1.25);
  box(scene, 4.45, 0.015, 0.018, mint, 0.45, 1.12, -0.34);
  box(scene, 1.35, 0.08, 0.65, charcoal, 1.25, 1.18, -1.25);
  box(scene, 0.18, 0.48, 0.12, metal, 1.25, 1.42, -1.65);
  box(scene, 1.55, 0.9, 0.09, charcoal, 1.25, 1.95, -1.72);
  textPanel(scene, ['THE WORKSPACE', 'DATA  /  AI', 'DESIGN WITH PURPOSE'], 1.42, 0.77, 1.25, 1.95, -1.66);

  // Office chair, rug, desk accessories, and a lounge area.
  const upholstery = material(0x48515a, { roughness: 0.95, metalness: 0 });
  const cushion = material(0x9b9186, { roughness: 1, metalness: 0 });
  const rug = material(0xaaa9a1, {
    map: loadTexture('office-assets/rug.jpg', 2, 2, true),
    normalMap: loadTexture('office-assets/rug-normal.jpg', 2, 2),
    normalScale: new THREE.Vector2(0.35, 0.35),
    roughness: 1,
    metalness: 0
  });
  box(scene, 4.8, 0.025, 3.1, rug, 0.6, 0.05, 0.45);
  const chair = new THREE.Group();
  chair.position.set(1.0, 0, 0.35);
  scene.add(chair);
  cylinder(chair, 0.07, 0.08, 0.58, metal, 0, 0.35, 0);
  for (let i = 0; i < 5; i += 1) {
    const leg = box(chair, 0.58, 0.045, 0.06, metal, Math.cos(i * Math.PI * 2 / 5) * 0.25, 0.08, Math.sin(i * Math.PI * 2 / 5) * 0.25);
    leg.rotation.y = -i * Math.PI * 2 / 5;
    sphere(chair, 0.075, charcoal, Math.cos(i * Math.PI * 2 / 5) * 0.52, 0.08, Math.sin(i * Math.PI * 2 / 5) * 0.52);
  }
  sphere(chair, 0.5, upholstery, 0, 0.71, 0).scale.set(0.9, 0.23, 0.83);
  const chairBack = sphere(chair, 0.5, upholstery, 0, 1.27, 0.38);
  chairBack.scale.set(0.88, 1.15, 0.2);
  chairBack.rotation.x = -0.12;
  box(chair, 0.07, 0.35, 0.07, metal, -0.5, 0.92, 0.1);
  box(chair, 0.07, 0.35, 0.07, metal, 0.5, 0.92, 0.1);
  box(chair, 0.11, 0.07, 0.55, upholstery, -0.5, 1.1, 0.1);
  box(chair, 0.11, 0.07, 0.55, upholstery, 0.5, 1.1, 0.1);
  cylinder(scene, 0.11, 0.08, 0.25, material(0xe4ddd1, { roughness: 0.35 }), 2.1, 1.23, -0.95);
  box(scene, 0.62, 0.04, 0.44, material(0xe6e1d8), -1.2, 1.15, -0.85);

  const sofa = new THREE.Group();
  sofa.position.set(4.5, 0, -0.25);
  sofa.rotation.y = -Math.PI / 2;
  scene.add(sofa);
  box(sofa, 2.15, 0.38, 0.88, upholstery, 0, 0.38, 0);
  box(sofa, 2.15, 0.82, 0.2, upholstery, 0, 0.85, -0.38);
  for (const x of [-0.75, 0.75]) box(sofa, 0.92, 0.12, 0.65, cushion, x * 0.62, 0.62, 0.03);
  for (const x of [-1.0, 1.0]) box(sofa, 0.18, 0.65, 0.9, upholstery, x, 0.58, 0);
  for (const x of [-0.85, 0.85]) {
    for (const z of [-0.3, 0.3]) cylinder(sofa, 0.035, 0.035, 0.2, metal, x, 0.1, z);
  }

  function addFurniture(name, position, maxSize, rotation, replace, file = 'model.gltf', parent = scene) {
    const loader = new THREE.GLTFLoader(loadingManager);
    loader.load(`office-assets/${name}/${file}`, (gltf) => {
      const object = gltf.scene;
      const bounds = new THREE.Box3().setFromObject(object);
      const size = bounds.getSize(new THREE.Vector3());
      const largestDimension = Math.max(size.x, size.y, size.z);
      if (!Number.isFinite(largestDimension) || largestDimension <= 0) {
        setStatus('furniture');
        console.error(`Invalid office model dimensions: ${name}`);
        return;
      }
      const scale = maxSize / largestDimension;
      object.scale.setScalar(scale);
      object.position.set(
        position[0] - (bounds.min.x + size.x / 2) * scale,
        position[1] - bounds.min.y * scale,
        position[2] - (bounds.min.z + size.z / 2) * scale
      );
      const wrapper = new THREE.Group();
      wrapper.position.set(...position);
      object.position.sub(wrapper.position);
      wrapper.rotation.y = rotation;
      wrapper.add(object);
      object.traverse((child) => {
        if (!child.isMesh) return;
        child.castShadow = true;
        child.receiveShadow = true;
        const materials = Array.isArray(child.material) ? child.material : [child.material];
        materials.forEach((item) => {
          if (item.map) item.map.colorSpace = THREE.SRGBColorSpace;
          if (item.emissiveMap) item.emissiveMap.colorSpace = THREE.SRGBColorSpace;
        });
      });
      parent.add(wrapper);
      if (replace) replace.visible = false;
    }, undefined, (error) => {
      setStatus('furniture');
      console.error(`Unable to load office model ${name}:`, error);
    });
  }
  if (THREE.GLTFLoader && location.protocol !== 'file:') {
    addFurniture('Sofa_01', [4.5, 0.05, -0.25], 2.15, -Math.PI / 2, sofa);
    addFurniture('modern_arm_chair_01', [4.35, 0.05, -2.25], 1.15, -Math.PI / 2);
    addFurniture('desk_lamp_arm_01', [-1.25, 1.12, -1.65], 0.85, Math.PI / 5);
    addFurniture('office-chair', [1.0, 0.05, 0.35], 1.3, Math.PI, chair, 'model.glb');
  }

  const plant = new THREE.Group();
  plant.position.set(-5.0, 0, -2.25);
  scene.add(plant);
  const pot = material(0x887f73, { roughness: 0.9 });
  const leaf = material(0x3c7254, { roughness: 0.8, metalness: 0, side: THREE.DoubleSide });
  cylinder(plant, 0.36, 0.25, 0.55, pot, 0, 0.28, 0);
  cylinder(plant, 0.045, 0.06, 1.5, material(0x544d37), 0, 1.25, 0);
  for (let i = 0; i < 11; i += 1) {
    const angle = i * 2.4;
    const stem = new THREE.Group();
    stem.position.set(0, 0.9 + (i % 5) * 0.22, 0);
    stem.rotation.y = angle;
    stem.rotation.z = 0.75 + (i % 3) * 0.18;
    plant.add(stem);
    cylinder(stem, 0.018, 0.025, 0.65, material(0x506447), 0, 0.32, 0);
    const blade = sphere(stem, 0.35, leaf, 0, 0.68, 0);
    blade.scale.set(0.42, 1.35, 0.12);
  }
  if (THREE.GLTFLoader && location.protocol !== 'file:') {
    addFurniture('potted_plant_02', [-5.0, 0.05, -2.25], 1.9, 0, plant);
  }

  const work = hotspot('work', [3.25, 0, 1.1], [5.4, 3.0, 5.8], [3.25, 1.45, 1.1]);
  const workTable = new THREE.Group();
  work.add(workTable);
  cylinder(workTable, 0.7, 0.7, 0.07, deskMaterial, 0, 0.65, 0);
  cylinder(workTable, 0.07, 0.07, 0.58, metal, 0, 0.34, 0);
  cylinder(workTable, 0.48, 0.48, 0.05, charcoal, 0, 0.06, 0);
  if (THREE.GLTFLoader && location.protocol !== 'file:') {
    addFurniture('modern_coffee_table_01', [0, 0.05, 0], 1.4, 0, workTable, 'model.gltf', work);
  }
  for (let i = 0; i < 3; i += 1) {
    const pane = box(work, 0.9, 0.65, 0.03, glass, (i - 1) * 0.25, 1.3 + i * 0.2, -i * 0.1);
    pane.rotation.y = -0.25;
  }
  const orbit = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.012, 8, 64), violet);
  orbit.position.set(0, 1.5, 0.12);
  work.add(orbit);
  animated.push(orbit);

  const about = hotspot('about', [2.2, 0, 2.4], [1.7, 2.1, 5.5], [2.2, 1.15, 2.4]);
  const avatarFallback = new THREE.Group();
  about.add(avatarFallback);
  const avatarMaterial = material(0x34434f, { metalness: 0, roughness: 0.9 });
  const headMaterial = material(0xc2957d, { roughness: 0.8 });
  sphere(avatarFallback, 0.2, headMaterial, 0, 1.72, 0).scale.set(0.86, 1.17, 0.94);
  sphere(avatarFallback, 0.2, charcoal, 0, 1.83, -0.025).scale.set(0.9, 0.55, 0.96);
  cylinder(avatarFallback, 0.09, 0.1, 0.15, headMaterial, 0, 1.49, 0);
  sphere(avatarFallback, 0.42, avatarMaterial, 0, 1.19, 0).scale.set(0.86, 1.1, 0.48);
  for (const side of [-1, 1]) {
    const arm = cylinder(avatarFallback, 0.11, 0.085, 0.62, avatarMaterial, side * 0.36, 1.13, 0);
    arm.rotation.z = side * 0.12;
    sphere(avatarFallback, 0.085, headMaterial, side * 0.4, 0.81, 0);
    const leg = cylinder(avatarFallback, 0.13, 0.09, 0.72, charcoal, side * 0.16, 0.44, 0);
    leg.rotation.z = side * -0.03;
    sphere(avatarFallback, 0.13, charcoal, side * 0.17, 0.08, 0.07).scale.set(0.85, 0.55, 1.5);
  }
  if (THREE.GLTFLoader && location.protocol !== 'file:') {
    new THREE.GLTFLoader(loadingManager).load('office-assets/avatar/model.glb', (gltf) => {
      const avatar = gltf.scene;
      avatar.updateMatrixWorld(true);
      const leftArm = avatar.getObjectByName('LeftArm');
      const rightArm = avatar.getObjectByName('RightArm');
      if (!leftArm || !rightArm) {
        setAvatarNote('avatarFallback');
        console.error('The avatar arm joints could not be found.');
        return;
      }
      for (const [arm, angle] of [[leftArm, -1.15], [rightArm, 1.15]]) {
        const axis = new THREE.Vector3(0, 0, 1).applyQuaternion(arm.parent.getWorldQuaternion(new THREE.Quaternion()).invert());
        arm.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(axis, angle));
      }
      avatar.updateMatrixWorld(true);
      const bounds = new THREE.Box3().setFromObject(avatar);
      const size = bounds.getSize(new THREE.Vector3());
      if (!Number.isFinite(size.y) || size.y <= 0) {
        setAvatarNote('avatarFallback');
        console.error('Invalid avatar model dimensions.');
        return;
      }
      const scale = 1.8 / size.y;
      avatar.scale.setScalar(scale);
      avatar.position.set(-(bounds.min.x + size.x / 2) * scale, -bounds.min.y * scale, -(bounds.min.z + size.z / 2) * scale);
      avatar.traverse((child) => {
        if (!child.isMesh) return;
        child.castShadow = true;
        child.receiveShadow = true;
      });
      about.add(avatar);
      avatarFallback.visible = false;
      avatarNote.hidden = true;
    }, undefined, (error) => {
      setAvatarNote('avatarFallback');
      console.error('Unable to load the 3D avatar:', error);
    });
  } else {
    setAvatarNote('avatarServer');
  }

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  function destinationAt(event) {
    const bounds = canvas.getBoundingClientRect();
    pointer.set((event.clientX - bounds.left) / bounds.width * 2 - 1, -(event.clientY - bounds.top) / bounds.height * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(objects, true)[0];
    if (!hit) return null;
    let node = hit.object;
    while (node && !node.userData.destination) node = node.parent;
    return node && node.userData.destination;
  }
  canvas.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    canvas.style.cursor = destinationAt(event) ? 'pointer' : '';
  });
  canvas.addEventListener('click', (event) => {
    const key = destinationAt(event);
    if (key) selectDestination(key);
  });

  function resize() {
    const width = sceneWrap.clientWidth;
    const height = sceneWrap.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = 60;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  if (typeof ResizeObserver === 'function') {
    new ResizeObserver(resize).observe(sceneWrap);
  }
  resize();
  let lastTime = 0;
  let frame;
  let assetsReady = false;
  function moveCamera(position, target, onComplete) {
    if (cameraTransition && cameraTransition.endPosition.equals(position) && cameraTransition.endTarget.equals(target)) {
      cameraTransition.onComplete = onComplete;
      return;
    }
    if (reducedMotion.matches) {
      camera.position.copy(position);
      cameraTarget.copy(target);
      cameraTransition = null;
      if (onComplete) onComplete();
      return;
    }
    if (camera.position.distanceToSquared(position) < 0.000001 && cameraTarget.distanceToSquared(target) < 0.000001) {
      cameraTransition = null;
      if (onComplete) onComplete();
      return;
    }
    cameraTransition = {
      startPosition: camera.position.clone(),
      startTarget: cameraTarget.clone(),
      endPosition: position.clone(),
      endTarget: target.clone(),
      progress: 0,
      onComplete
    };
  }
  loadingManager.onLoad = () => {
    if (!sceneWrap.classList.contains('is-loading')) return;
    assetsReady = true;
    render(performance.now());
  };
  function render(time) {
    const elapsed = Math.max(0, (time - (lastTime || time)) / 1000);
    const delta = Math.min(elapsed, 0.05);
    lastTime = time;
    if (cameraTransition) {
      cameraTransition.progress = reducedMotion.matches ? 1 : Math.min(1, cameraTransition.progress + elapsed / 2.2);
      const progress = cameraTransition.progress;
      const eased = progress * progress * (3 - 2 * progress);
      camera.position.lerpVectors(cameraTransition.startPosition, cameraTransition.endPosition, eased);
      camera.position.z += Math.sin(Math.PI * eased) * 0.8;
      camera.position.y += Math.sin(Math.PI * eased) * 0.25;
      cameraTarget.lerpVectors(cameraTransition.startTarget, cameraTransition.endTarget, eased);
      if (progress === 1) {
        const onComplete = cameraTransition.onComplete;
        cameraTransition = null;
        if (onComplete) onComplete();
      }
    }
    camera.lookAt(cameraTarget);
    if (!reducedMotion.matches) {
      animated.forEach((item, index) => { item.rotation.y += delta * (index ? -0.3 : 0.4); });
    }
    renderer.render(scene, camera);
    const introBounds = !selected ? intro.getBoundingClientRect() : null;
    const markerBounds = markers.getBoundingClientRect();
    Object.entries(anchors).forEach(([key, anchor]) => {
      const point = anchor.group.position.clone();
      point.y = key === 'about' ? 1.95 : key === 'skills' ? 2.9 : key === 'work' ? 2.3 : 3.8;
      point.project(camera);
      const left = THREE.MathUtils.clamp((point.x + 1) * 50, 14, 86);
      const top = (-point.y + 1) * 50;
      const x = markerBounds.left + markerBounds.width * left / 100;
      const y = markerBounds.top + markerBounds.height * top / 100;
      const overlapsIntro = introBounds && x + anchor.markerWidth / 2 > introBounds.left &&
        x - anchor.markerWidth / 2 < introBounds.right && y + 16 > introBounds.top && y - 16 < introBounds.bottom;
      anchor.marker.hidden = Boolean(selected) || overlapsIntro || point.z > 1 || point.x < -1 || point.x > 1 || point.y < -1 || point.y > 1;
      anchor.marker.style.left = `${left}%`;
      anchor.marker.style.top = `${top}%`;
    });
    if (sceneWrap.classList.contains('is-loading')) {
      sceneLoading.hidden = true;
      sceneWrap.classList.remove('is-loading');
      if (statusMessage === 'loading') {
        setStatus('ready');
      }
    }
    if (!document.hidden) frame = window.requestAnimationFrame(render);
  }
  function visibilityChanged() {
    if (document.hidden) {
      window.cancelAnimationFrame(frame);
    } else if (assetsReady) {
      lastTime = 0;
      frame = window.requestAnimationFrame(render);
    }
  }
  canvas.addEventListener('webglcontextlost', () => {
    window.cancelAnimationFrame(frame);
    document.removeEventListener('visibilitychange', visibilityChanged);
    markers.replaceChildren();
    canvas.hidden = true;
    sceneLoading.hidden = true;
    sceneWrap.classList.remove('is-loading');
    avatarNote.hidden = true;
    sceneController = null;
    setStatus('interrupted');
    showDestination();
    console.error('The interactive office lost its WebGL context.');
  });
  document.addEventListener('visibilitychange', visibilityChanged);
  return {
    translate() {
      Object.entries(anchors).forEach(([key, anchor]) => {
        anchor.marker.textContent = markerLabels[key][language === 'ar' ? 1 : 0];
        anchor.markerWidth = anchor.marker.offsetWidth;
      });
      panelRefreshers.forEach((redraw) => redraw());
    },
    focus(key, onComplete) {
      moveCamera(anchors[key].position, anchors[key].target, onComplete);
      resize();
    },
    reset() {
      moveCamera(defaultPosition, defaultTarget);
      resize();
    }
  };
}

try {
  if (!window.THREE) throw new Error('The 3D library could not be loaded.');
  sceneController = createOffice(window.THREE);
  if (!window.THREE.GLTFLoader || location.protocol === 'file:') {
    setStatus('server');
  }
} catch (error) {
  console.error('Unable to start the interactive office:', error);
  setStatus('unavailable');
  canvas.hidden = true;
  sceneLoading.hidden = true;
  sceneWrap.classList.remove('is-loading');
  avatarNote.hidden = true;
}

(() => {
  const chapters = [
    {
      en: ['01 / THE HUMAN INTERFACE', 'Hands on the wheel.', 'A person uses the interface to direct each step. The software does the work, but the journey passes through human controls.', 'AN ANALOGY, NOT A PERFORMANCE COMPARISON'],
      ar: ['٠١ / واجهة الإنسان', 'اليدان على المقود.', 'يستخدم الإنسان الواجهة لتوجيه كل خطوة. تنفذ البرمجيات العمل، لكن الرحلة تمر عبر عناصر تحكم بشرية.', 'تشبيه توضيحي، وليس مقارنة في الأداء']
    },
    {
      en: ['02 / THE AGENT', 'A new passenger.', 'A person sets the task. An AI agent can use approved capabilities and bring back a result. People remain responsible.', 'ASSISTANCE DOES NOT GUARANTEE AUTONOMY'],
      ar: ['٠٢ / الوكيل', 'راكب جديد.', 'يحدد الإنسان المهمة. ويمكن لوكيل الذكاء الاصطناعي استخدام قدرات معتمدة وإعادة النتيجة، مع بقاء المسؤولية على الإنسان.', 'المساعدة لا تعني استقلالية مضمونة']
    },
    {
      en: ['03 / THE CONNECTION', 'One platform. More ways in.', 'MCP is a standardized connection between an AI application and available tools and context. It is not the driver or the safety system.', 'AGENTS CAN ALSO USE APIS WITHOUT MCP'],
      ar: ['٠٣ / الاتصال', 'منصة واحدة، وطرق أكثر للوصول.', 'يوحد MCP طريقة اتصال تطبيق الذكاء الاصطناعي بالأدوات والسياق المتاحين. إنه ليس السائق ولا نظام الأمان.', 'يمكن للوكلاء استخدام الواجهات البرمجية دون MCP']
    },
    {
      en: ['04 / TRUST & VALUE', 'The journey needs guardrails.', 'Identity, permissions, human review and clear costs matter as agents interact across systems. Governance does not arrive automatically.', 'ILLUSTRATIVE SCENE / NOT A BENCHMARK'],
      ar: ['٠٤ / الثقة والقيمة', 'الرحلة تحتاج إلى ضوابط.', 'تزداد أهمية الهوية والصلاحيات والمراجعة البشرية ووضوح التكلفة مع تفاعل الوكلاء بين الأنظمة. الحوكمة لا تتحقق تلقائيًا.', 'مشهد توضيحي / ليس معيارًا للأداء']
    }
  ];
  const buttons = [...document.querySelectorAll('[data-chapter]')];
  const motionButton = document.getElementById('motion');
  const status = document.getElementById('scene-status');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const language = document.documentElement.lang === 'ar' ? 'ar' : 'en';
  let selected = 0;
  let motionEnabled = !reducedMotion.matches;
  let controller;

  function updateMotionButton() {
    motionButton.textContent = language === 'ar'
      ? (motionEnabled ? 'إيقاف الحركة' : 'تشغيل الحركة')
      : (motionEnabled ? 'Pause motion' : 'Play motion');
  }

  function updateChapter() {
    const text = chapters[selected][language];
    ['chapter-index', 'chapter-title', 'chapter-description', 'chapter-note'].forEach((id, index) => {
      document.getElementById(id).textContent = text[index];
    });
    buttons.forEach((button, index) => button.setAttribute('aria-pressed', String(index === selected)));
    if (controller) controller.select(selected);
  }

  buttons.forEach((button, index) => button.addEventListener('click', () => {
    selected = index;
    updateChapter();
  }));
  if (language === 'ar') {
    document.querySelectorAll('[data-en][data-ar]').forEach((element) => {
      element.textContent = element.dataset[language];
    });
  }
  motionButton.addEventListener('click', () => {
    motionEnabled = !motionEnabled;
    updateMotionButton();
    if (controller) controller.setMotion(motionEnabled);
  });
  reducedMotion.addEventListener('change', (event) => {
    if (event.matches) {
      motionEnabled = false;
      updateMotionButton();
      if (controller) controller.setMotion(false);
    }
  });
  updateMotionButton();

  function createScene() {
    const canvas = document.getElementById('scene');
    const THREE = window.THREE;
    if (!THREE || !THREE.GLTFLoader) throw new Error('Required 3D assets are unavailable.');

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1725);
    scene.fog = new THREE.Fog(0x0b1725, 15, 40);
    const camera = new THREE.PerspectiveCamera(38, 1, .1, 100);
    scene.add(new THREE.HemisphereLight(0xbde9ef, 0x203044, 1.65));
    const key = new THREE.DirectionalLight(0xffe6cc, 2.5);
    key.position.set(-5, 9, 6);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -9; key.shadow.camera.right = 9;
    key.shadow.camera.top = 9; key.shadow.camera.bottom = -9;
    key.shadow.normalBias = .025;
    scene.add(key);
    const mintLight = new THREE.PointLight(0x56f5d2, 45, 16);
    mintLight.position.set(-4, 3.5, 1);
    scene.add(mintLight);
    const violetLight = new THREE.PointLight(0x7774ff, 55, 17);
    violetLight.position.set(5, 4, -4);
    scene.add(violetLight);
    const material = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: .56, metalness: .35, ...extra });
    const mint = material(0x7af6e0, { emissive: 0x2dbea5, emissiveIntensity: 1.3 });
    const purple = material(0x9b9eff, { emissive: 0x585de1, emissiveIntensity: 1 });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), material(0x111f2a, { roughness: .8 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -.15;
    floor.receiveShadow = true;
    scene.add(floor);
    const platform = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 4.65, .25, 80), material(0x263e49, { metalness: .65, roughness: .38 }));
    platform.receiveShadow = true;
    platform.position.y = -.04;
    scene.add(platform);
    const circle = new THREE.Mesh(new THREE.TorusGeometry(4.25, .024, 10, 128), mint);
    circle.rotation.x = Math.PI / 2;
    circle.position.y = .1;
    scene.add(circle);
    const innerCircle = new THREE.Mesh(new THREE.TorusGeometry(3.55, .009, 8, 128), material(0x557c81, { emissive: 0x255754, emissiveIntensity: .5 }));
    innerCircle.rotation.x = Math.PI / 2;
    innerCircle.position.y = .1;
    scene.add(innerCircle);

    const environment = new THREE.Group();
    for (let i = 0; i < 21; i++) {
      const angle = i / 21 * Math.PI * 2;
      const radius = 7.2 + (i % 3) * .65;
      const height = 1.1 + (i * 13 % 9) * .3;
      const tower = new THREE.Mesh(new THREE.BoxGeometry(.45 + (i % 3) * .18, height, .45), material(0x203442, { emissive: 0x0b2531, emissiveIntensity: .35 }));
      tower.position.set(Math.sin(angle) * radius, height / 2, Math.cos(angle) * radius);
      environment.add(tower);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(.25, .025, .25), i % 4 === 0 ? purple : mint);
      cap.position.set(tower.position.x, height + .02, tower.position.z);
      environment.add(cap);
    }
    scene.add(environment);

    const models = [new THREE.Group(), new THREE.Group()];
    models.forEach((group) => scene.add(group));
    const wheels = [];
    function loadModel(url, target, name, modern) {
      return new Promise((resolve, reject) => {
        new THREE.GLTFLoader().load(url, (gltf) => {
          const model = gltf.scene;
          model.traverse((object) => {
            if (modern && /^Wheel(Front|Rear)[LR]$/.test(object.name)) {
              wheels.push({ object, initial: object.quaternion.clone() });
            }
            if (/^(License[_ ]?Plate|InteriorSteering|InteriorPedal)$/.test(object.name) && modern) object.visible = false;
            if (!object.isMesh) return;
            object.castShadow = true;
            object.receiveShadow = true;
            if (modern) {
              for (const mat of (Array.isArray(object.material) ? object.material : [object.material])) {
                if (mat.name === 'Paint 1 Carmine') { mat.color.set(0xdce9ee); mat.metalness = .72; mat.roughness = .23; }
                if (mat.name === 'Paint 2 Carmine') mat.color.set(0x263e49);
              }
            }
          });
          const fabric = model.getObjectByName('Fabric');
          if (fabric && fabric.parent) fabric.parent.remove(fabric);
          if (!modern) {
            const body = model.getObjectByName('ToyCar');
            if (body && body.material && body.material.map && body.material.map.image) {
              const image = body.material.map.image;
              const surface = document.createElement('canvas');
              surface.width = image.width;
              surface.height = image.height;
              const context = surface.getContext('2d');
              context.drawImage(image, 0, 0);
              context.fillStyle = '#46515f';
              context.fillRect(surface.width / 2, 0, surface.width / 2, surface.height);
              context.fillRect(surface.width / 4, 0, surface.width / 4, surface.height / 4);
              body.material.map = body.material.map.clone();
              body.material.map.image = surface;
              body.material.map.needsUpdate = true;
            }
          }
          model.rotation.y = Math.PI / 2;
          model.updateMatrixWorld(true);
          const size = new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3());
          if (!Number.isFinite(size.x) || size.x <= 0) { reject(new Error(`${name} model has invalid bounds.`)); return; }
          model.scale.setScalar(4.5 / size.x);
          model.updateMatrixWorld(true);
          const bounds = new THREE.Box3().setFromObject(model);
          const center = bounds.getCenter(new THREE.Vector3());
          model.position.set(-center.x, .1 - bounds.min.y, -center.z);
          target.add(model);
          resolve();
        }, undefined, (error) => reject(new Error(`${name} model could not load: ${error.message || error}`)));
      });
    }

    const connection = new THREE.Group();
    const connectionPoints = [];
    let previousNode;
    for (let i = 0; i < 5; i++) {
      const node = new THREE.Mesh(new THREE.IcosahedronGeometry(i === 2 ? .25 : .14, 1), i === 2 ? mint : purple);
      node.position.set(-2.7 + i * 1.35, 2.2 + Math.sin(i * 1.1) * .35, -1.7);
      connectionPoints.push(node.position.clone());
      connection.add(node);
      if (previousNode) {
        const geometry = new THREE.BufferGeometry().setFromPoints([previousNode.position, node.position]);
        connection.add(new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: 0x6bf7dc, transparent: true, opacity: .8 })));
      }
      previousNode = node;
    }
    const signals = Array.from({ length: 3 }, (_, index) => {
      const signal = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 12), mint);
      signal.position.copy(connectionPoints[index + 1]);
      connection.add(signal);
      return signal;
    });
    scene.add(connection);
    const guard = new THREE.Group();
    const shieldRadius = new THREE.Vector3(3.2, 2.7, 2.3);
    const shieldMaterial = new THREE.MeshBasicMaterial({
      color: 0x79f7e0, transparent: true, opacity: .09,
      side: THREE.DoubleSide, depthWrite: false
    });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), shieldMaterial);
    dome.scale.copy(shieldRadius);
    dome.position.y = .12;
    guard.add(dome);
    const shieldLine = new THREE.LineBasicMaterial({ color: 0x82ffe2, transparent: true, opacity: .48, depthWrite: false });
    function addShieldLine(points) {
      guard.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), shieldLine));
    }
    for (let latitude = 1; latitude <= 4; latitude++) {
      const phi = latitude * Math.PI / 8;
      const points = [];
      for (let step = 0; step <= 64; step++) {
        const theta = step * Math.PI * 2 / 64;
        points.push(new THREE.Vector3(
          shieldRadius.x * Math.sin(phi) * Math.cos(theta),
          .12 + shieldRadius.y * Math.cos(phi),
          shieldRadius.z * Math.sin(phi) * Math.sin(theta)
        ));
      }
      addShieldLine(points);
    }
    for (let meridian = 0; meridian < 12; meridian++) {
      const theta = meridian * Math.PI * 2 / 12;
      const points = [];
      for (let step = 0; step <= 24; step++) {
        const phi = step * Math.PI / 48;
        points.push(new THREE.Vector3(
          shieldRadius.x * Math.sin(phi) * Math.cos(theta),
          .12 + shieldRadius.y * Math.cos(phi),
          shieldRadius.z * Math.sin(phi) * Math.sin(theta)
        ));
      }
      addShieldLine(points);
    }
    const scanRing = new THREE.Mesh(
      new THREE.TorusGeometry(1, .012, 8, 96),
      new THREE.MeshBasicMaterial({ color: 0xc3fff3, transparent: true, opacity: .75, depthWrite: false })
    );
    scanRing.rotation.x = Math.PI / 2;
    scanRing.scale.set(shieldRadius.x * .9, shieldRadius.z * .9, 1);
    scanRing.position.y = .75;
    guard.add(scanRing);
    const badge = new THREE.Group();
    const outline = [
      [-.38, .32], [0, .48], [.38, .32], [.35, -.05],
      [.23, -.28], [0, -.43], [-.23, -.28], [-.35, -.05], [-.38, .32]
    ].map(([x, y]) => new THREE.Vector3(x, y, 0));
    badge.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(outline), new THREE.LineBasicMaterial({ color: 0xaaffed })));
    badge.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-.18, .01, .01), new THREE.Vector3(-.04, -.12, .01), new THREE.Vector3(.2, .15, .01)
    ]), new THREE.LineBasicMaterial({ color: 0xcafff4 })));
    badge.position.set(0, 2.15, -1.9);
    badge.scale.setScalar(1.2);
    guard.add(badge);
    scene.add(guard);
    const target = new THREE.Vector3(0, 1.0, 0);
    const positions = [
      new THREE.Vector3(7.7, 4.0, 8.5),
      new THREE.Vector3(7.4, 3.2, 8.1),
      new THREE.Vector3(7.0, 4.4, 8.4),
      new THREE.Vector3(8.1, 4.2, 7.1)
    ];
    let active = 0;
    let activeModel = 0;
    let transition = 1;
    let turn = 0;
    let elapsed = 0;
    let lastFrame;
    const spin = new THREE.Quaternion();
    const wheelAxis = new THREE.Vector3(1, 0, 0);
    const modelStates = ['unloaded', 'unloaded'];
    const assetRoot = '/blog/when-software-gets-a-new-kind-of-user/';
    function ensureModel(index) {
      const loading = language === 'ar' ? 'جارٍ تحميل النموذج ثلاثي الأبعاد…' : 'Loading the 3D model…';
      const failed = language === 'ar' ? 'تعذر تحميل النموذج ثلاثي الأبعاد. المقال متاح أدناه.' : 'A 3D model could not be loaded. The article remains available below.';
      if (modelStates[index] === 'ready') { status.textContent = ''; return; }
      if (modelStates[index] === 'failed') { status.textContent = failed; return; }
      status.textContent = loading;
      if (modelStates[index] === 'loading') return;
      modelStates[index] = 'loading';
      loadModel(assetRoot + (index === 0 ? 'vintage.glb' : 'concept.glb'), models[index], index === 0 ? 'Classic car' : 'Concept car', index === 1)
        .then(() => {
          modelStates[index] = 'ready';
          if (activeModel === index) status.textContent = '';
        })
        .catch((error) => {
          modelStates[index] = 'failed';
          console.error(error);
          if (activeModel === index) status.textContent = failed;
        });
    }
    camera.position.copy(positions[0]);
    function settle() {
      models.forEach((model, index) => {
        model.visible = index === activeModel;
        model.scale.setScalar(1);
        model.position.x = 0;
      });
      transition = 1;
      camera.position.copy(positions[active]);
    }
    function select(index) {
      active = index;
      const nextModel = index === 0 ? 0 : 1;
      if (nextModel !== activeModel) {
        activeModel = nextModel;
        transition = 0;
        models.forEach((model) => { model.visible = true; });
      }
      connection.visible = index === 2;
      guard.visible = index === 3;
      ensureModel(nextModel);
      if (!motionEnabled) settle();
    }
    select(0);
    function resize() {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.fov = width < 500 ? 72 : width < 850 ? 55 : 38;
      camera.updateProjectionMatrix();
    }
    window.addEventListener('resize', resize);
    resize();
    function render(now) {
      const delta = lastFrame === undefined ? 0 : Math.min((now - lastFrame) / 1000, .05);
      lastFrame = now;
      if (motionEnabled) {
        elapsed += delta;
        transition = Math.min(1, transition + delta / 1.25);
        const incoming = THREE.MathUtils.smoothstep(transition, .28, 1);
        const outgoing = 1 - THREE.MathUtils.smoothstep(transition, 0, .7);
        models.forEach((model, index) => {
          const progress = index === activeModel ? incoming : outgoing;
          model.visible = progress > .001;
          model.scale.setScalar(Math.max(.001, progress));
          model.position.x = (1 - progress) * (index === activeModel ? -1.5 : 1.5);
        });
        turn += delta * .18;
        models.forEach((model) => { model.rotation.y = Math.sin(turn) * .42; });
        spin.setFromAxisAngle(wheelAxis, incoming * Math.PI * 2);
        wheels.forEach(({ object, initial }) => object.quaternion.copy(initial).multiply(spin));
        camera.position.lerp(positions[active], 1 - Math.exp(-delta * 2));
        circle.rotation.z += delta * .06;
        const scanHeight = .35 + (Math.sin(elapsed * .8) * .5 + .5) * 1.75;
        const scanRadius = Math.sqrt(1 - Math.pow((scanHeight - .12) / shieldRadius.y, 2));
        scanRing.position.y = scanHeight;
        scanRing.scale.set(shieldRadius.x * scanRadius, shieldRadius.z * scanRadius, 1);
        shieldMaterial.opacity = .08 + .025 * (Math.sin(elapsed * 1.4) * .5 + .5);
        signals.forEach((signal, index) => {
          const progress = ((elapsed * .35 + index / signals.length) % 1) * (connectionPoints.length - 1);
          const segment = Math.min(Math.floor(progress), connectionPoints.length - 2);
          signal.position.lerpVectors(connectionPoints[segment], connectionPoints[segment + 1], progress - segment);
        });
      }
      camera.lookAt(target);
      renderer.render(scene, camera);
      requestAnimationFrame(render);
    }
    requestAnimationFrame(render);
    return {
      select,
      setMotion(enabled) {
        if (!enabled) settle();
        lastFrame = undefined;
      }
    };
  }

  try {
    controller = createScene();
    updateChapter();
  } catch (error) {
    console.error('Unable to start 3D scene:', error);
    status.textContent = language === 'ar' ? 'المشهد ثلاثي الأبعاد غير متاح في هذا المتصفح. المقال متاح أدناه.' : '3D is unavailable in this browser. The article remains available below.';
  }
})();

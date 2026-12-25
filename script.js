window.addEventListener('pageshow', (event) => {
  let returnLanguage;
  try {
    returnLanguage = sessionStorage.getItem('office-return-language');
    sessionStorage.removeItem('office-return-language');
  } catch (error) {
    console.warn('Could not restore the office language for browser navigation:', error);
    return;
  }
  const navigation = performance.getEntriesByType('navigation')[0];
  if ((event.persisted || (navigation && navigation.type === 'back_forward')) &&
      (returnLanguage === 'ar' || returnLanguage === 'en') &&
      returnLanguage !== document.documentElement.lang) {
    window.location.replace(document.querySelector('.language-switch').href);
  }
});

const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}

if (document.documentElement) {
  document.documentElement.classList.add('motion-ready');
}

const revealTargets = document.querySelectorAll('.section-heading, .principles>div, .work-card, .story-grid, .journey-layout');

if (typeof IntersectionObserver === 'function') {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px' });

  revealTargets.forEach((target) => {
    target.classList.add('reveal');
    revealObserver.observe(target);
  });
} else {
  revealTargets.forEach((target) => target.classList.add('is-visible'));
}

const hero = document.querySelector('.hero');
const controls = document.querySelector('.blueprint-controls');
const note = document.querySelector('.blueprint-note');
const insightLabel = document.querySelector('.blueprint-insight-label');
const layerButtons = document.querySelectorAll('.blueprint-tabs button');
const layerNotes = {
  data: { label: '01 / THE FOUNDATION', note: 'Trusted data is where better decisions begin.' },
  ai: { label: '02 / THE POSSIBILITY', note: 'Thoughtful AI turns knowledge into new possibilities.' },
  people: { label: '03 / THE PURPOSE', note: 'Real impact starts and ends with people.' }
};

if (hero && controls && note && insightLabel && layerButtons.length) {
  controls.hidden = false;
  hero.dataset.layer = 'data';
  layerButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const layer = button.dataset.layer;
      if (!Object.hasOwn(layerNotes, layer)) return;
      hero.dataset.layer = layer;
      note.textContent = layerNotes[layer].note;
      insightLabel.textContent = layerNotes[layer].label;
      layerButtons.forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button));
      });
    });
  });
}

const artwork = document.querySelector('.hero-art');
const blueprint = document.querySelector('.blueprint');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (artwork && blueprint) {
  const resetTilt = () => {
    blueprint.style.removeProperty('--tilt-x');
    blueprint.style.removeProperty('--tilt-y');
  };

  artwork.addEventListener('pointermove', (event) => {
    if (reducedMotion.matches || event.pointerType === 'touch') return;
    const bounds = artwork.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    blueprint.style.setProperty('--tilt-x', `${-y * 5}deg`);
    blueprint.style.setProperty('--tilt-y', `${x * 5}deg`);
  });
  artwork.addEventListener('pointerleave', resetTilt);
  reducedMotion.addEventListener('change', resetTilt);
}

const workCards = document.querySelectorAll('.work-card');

workCards.forEach((card) => {
  card.addEventListener('pointermove', (event) => {
    if (reducedMotion.matches || event.pointerType === 'touch') return;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    card.style.setProperty('--card-x', `${-y * 8}deg`);
    card.style.setProperty('--card-y', `${x * 10}deg`);
    card.style.setProperty('--spot-x', `${(x + 0.5) * 100}%`);
    card.style.setProperty('--spot-y', `${(y + 0.5) * 100}%`);
  });

  card.addEventListener('pointerleave', () => {
    card.style.removeProperty('--card-x');
    card.style.removeProperty('--card-y');
    card.style.removeProperty('--spot-x');
    card.style.removeProperty('--spot-y');
  });
});

const magneticButtons = document.querySelectorAll('.button, .header-contact');

magneticButtons.forEach((button) => {
  button.addEventListener('pointermove', (event) => {
    if (reducedMotion.matches || event.pointerType === 'touch') return;
    const bounds = button.getBoundingClientRect();
    const x = event.clientX - (bounds.left + bounds.width / 2);
    const y = event.clientY - (bounds.top + bounds.height / 2);
    button.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
  });

  button.addEventListener('pointerleave', () => {
    button.style.removeProperty('transform');
  });
});

const journey = document.querySelector('.journey');
const chapters = document.querySelectorAll('.chapter');

chapters.forEach((chapter) => {
  chapter.addEventListener('toggle', () => {
    if (!chapter.open) return;
    chapters.forEach((item) => {
      if (item !== chapter) item.open = false;
    });
  });
});

if (journey) {
  journey.addEventListener('pointermove', (event) => {
    if (reducedMotion.matches || event.pointerType === 'touch') return;
    const bounds = journey.getBoundingClientRect();
    journey.style.setProperty('--journey-x', `${event.clientX - bounds.left}px`);
    journey.style.setProperty('--journey-y', `${event.clientY - bounds.top}px`);
  });

  journey.addEventListener('pointerleave', () => {
    journey.style.removeProperty('--journey-x');
    journey.style.removeProperty('--journey-y');
  });

  const updateJourneyProgress = () => {
    const bounds = journey.getBoundingClientRect();
    const viewport = window.innerHeight || 1;
    const progress = Math.min(1, Math.max(0, (viewport - bounds.top) / (bounds.height + viewport * 0.35)));
    journey.querySelector('.journey-chapters')?.style.setProperty('--journey-progress', progress.toFixed(3));
  };

  window.addEventListener('scroll', updateJourneyProgress, { passive: true });
  window.addEventListener('resize', updateJourneyProgress);
  updateJourneyProgress();
}

const field = document.querySelector('.hero-field');

if (field && typeof field.getContext === 'function' && typeof window.requestAnimationFrame === 'function') {
  const context = field.getContext('2d');

  if (context) {
    const particles = [];
    let width = 0;
    let height = 0;
    let pointerX = 0;
    let pointerY = 0;
    let frame = 0;

    const resize = () => {
      const bounds = field.getBoundingClientRect();
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      field.width = Math.round(width * scale);
      field.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);

      const count = width < 700 ? 54 : 150;
      particles.length = 0;
      for (let index = 0; index < count; index += 1) {
        particles.push({
          x: width * (0.42 + Math.random() * 0.58),
          y: Math.random() * height,
          z: 0.2 + Math.random() * 0.8,
          size: 0.5 + Math.random() * 1.25,
          speed: 0.08 + Math.random() * 0.22,
          phase: Math.random() * Math.PI * 2
        });
      }
    };

    const draw = (time) => {
      context.clearRect(0, 0, width, height);
      const centerX = width * 0.72 + pointerX * 18;
      const centerY = height * 0.48 + pointerY * 12;

      particles.forEach((particle, index) => {
        particle.phase += particle.speed * 0.012;
        const driftX = Math.sin(particle.phase + particle.z * 3) * 12;
        const driftY = Math.cos(particle.phase * 0.7) * 8;
        const x = particle.x + driftX + pointerX * particle.z * 18;
        const y = particle.y + driftY + pointerY * particle.z * 12;
        const depth = particle.z;
        const dx = x - centerX;
        const dy = y - centerY;
        const scale = 0.55 + depth * 0.75;

        context.beginPath();
        context.fillStyle = `rgba(164, 245, 229, ${0.16 + depth * 0.46})`;
        context.arc(centerX + dx * scale, centerY + dy * scale, particle.size * scale, 0, Math.PI * 2);
        context.fill();

        if (index % 7 === 0) {
          const neighbor = particles[(index + 11) % particles.length];
          if (!neighbor) return;
          const nx = neighbor.x + pointerX * neighbor.z * 18;
          const ny = neighbor.y + pointerY * neighbor.z * 12;
          context.beginPath();
          context.strokeStyle = `rgba(135, 205, 211, ${0.025 + depth * 0.03})`;
          context.moveTo(centerX + (x - centerX) * scale, centerY + (y - centerY) * scale);
          context.lineTo(centerX + (nx - centerX) * (0.55 + neighbor.z * 0.75), centerY + (ny - centerY) * (0.55 + neighbor.z * 0.75));
          context.stroke();
        }
      });

      if (!reducedMotion.matches) {
        frame = window.requestAnimationFrame(draw);
      }
    };

    hero.addEventListener('pointermove', (event) => {
      if (reducedMotion.matches) return;
      const bounds = hero.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
      hero.style.setProperty('--hero-x', `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
      hero.style.setProperty('--hero-y', `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
    });

    hero.addEventListener('pointerleave', () => {
      pointerX = 0;
      pointerY = 0;
      hero.style.removeProperty('--hero-x');
      hero.style.removeProperty('--hero-y');
    });

    window.addEventListener('resize', resize);
    reducedMotion.addEventListener('change', () => {
      window.cancelAnimationFrame(frame);
      if (reducedMotion.matches) draw(0);
      else frame = window.requestAnimationFrame(draw);
    });

    resize();
    frame = window.requestAnimationFrame(draw);
  }
}

const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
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

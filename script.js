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

const guideForm = document.querySelector('.guide-form');
const guideQuestion = document.getElementById('guide-question');
const guideSubmit = document.querySelector('.guide-submit');
const guideCancel = document.querySelector('.guide-cancel');
const guideStatus = document.querySelector('.guide-status');
const guideAnswer = document.querySelector('.guide-answer');
const guideAnswerLabel = document.querySelector('.guide-answer-label');
const guideAnswerText = document.querySelector('.guide-answer-text');
const guideAnswerSource = document.querySelector('.guide-answer-source');
const guideSuggestions = document.querySelectorAll('.guide-suggestions button');

if (guideForm && guideQuestion && guideSubmit && guideCancel && guideStatus && guideAnswer && guideAnswerLabel && guideAnswerText && guideAnswerSource) {
  const model = globalThis.LanguageModel;
  const modelOptions = {
    expectedInputs: [{ type: 'text', languages: ['en'] }],
    expectedOutputs: [{ type: 'text', languages: ['en'] }]
  };
  const guideContext = `You are an experimental AI guide, not Ahmed. Answer briefly in English using only the public facts below.
If the answer is not in those facts, say you do not have that information. Do not invent details, results, metrics, or opinions.
Ahmed Shokr is a Dubai-based solution engineer, architect and builder. He connects people, data and AI.
His approach emphasizes understanding complex challenges, building with purpose, and making trust tangible.
His public writing discusses enterprise AI grounded in governed metadata, certified metrics and business definitions.
Another article discusses the perspectives of the data architect and data protection officer across the data lifecycle.
He worked in product, operations and technology leadership at FinFlx, a workplace savings startup.
His career journey includes enterprise data architecture at Kuwait Finance House, government systems at the Ministry of Finance in Kuwait, and earlier software development in Egypt.
His public LinkedIn profile is https://www.linkedin.com/in/ahmedshokr.`;
  let ready = false;
  let controller;

  const setControls = (enabled) => {
    guideQuestion.disabled = !enabled;
    guideSubmit.disabled = !enabled;
  };

  guideSuggestions.forEach((button) => { button.disabled = false; });
  if (!model || typeof model.availability !== 'function' || typeof model.create !== 'function') {
    guideStatus.textContent = 'On-device AI is unavailable in this browser. You can still explore the prepared answers above.';
  } else {
    Promise.resolve().then(() => model.availability(modelOptions)).then((availability) => {
      if (availability === 'unavailable') {
        guideStatus.textContent = 'On-device AI is unavailable on this device. You can still explore the prepared answers above.';
        return;
      }
      if (!['available', 'downloadable', 'downloading'].includes(availability)) {
        guideStatus.textContent = `The AI model reported an unsupported availability status: ${availability}.`;
        return;
      }
      ready = true;
      setControls(true);
      guideStatus.textContent = availability === 'available'
        ? 'Ready on this device. Your question stays in your browser.'
        : 'A potentially large model download may start when you ask a question.';
    }).catch((error) => {
      console.error('Could not check on-device AI availability:', error);
      guideStatus.textContent = 'Could not check on-device AI availability. Please try again later.';
    });
  }

  guideSuggestions.forEach((button) => {
    button.addEventListener('click', () => {
      guideQuestion.value = button.dataset.question;
      guideAnswer.hidden = false;
      guideAnswerLabel.textContent = 'GUIDE / PREPARED ANSWER';
      guideAnswerText.textContent = button.dataset.answer;
      guideAnswerSource.href = button.dataset.source;
      guideStatus.textContent = ready
        ? 'Prepared answer. You can also ask the on-device AI for a generated response.'
        : 'Prepared answer. On-device AI is not currently available on this device.';
    });
  });

  guideCancel.addEventListener('click', () => {
    if (controller) controller.abort();
  });

  guideForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const question = guideQuestion.value.trim();
    if (!ready) {
      guideStatus.textContent = 'The on-device AI guide is not available yet.';
      return;
    }
    if (!question) {
      guideStatus.textContent = 'Enter a question before asking the guide.';
      guideQuestion.focus();
      return;
    }

    setControls(false);
    guideSuggestions.forEach((button) => { button.disabled = true; });
    guideCancel.hidden = false;
    guideAnswer.hidden = true;
    guideStatus.textContent = 'Starting the on-device model…';
    controller = new AbortController();
    let session;

    try {
      session = await model.create({
        ...modelOptions,
        initialPrompts: [{ role: 'system', content: guideContext }],
        signal: controller.signal,
        monitor(monitor) {
          monitor.addEventListener('downloadprogress', (progress) => {
            guideStatus.textContent = `Downloading the AI model: ${Math.round(progress.loaded * 100)}%.`;
          });
        }
      });
      guideStatus.textContent = 'Thinking on your device…';
      const answer = await session.prompt(question, { signal: controller.signal });
      if (!answer.trim()) throw new Error('The model returned an empty response.');
      guideAnswer.hidden = false;
      guideAnswerLabel.textContent = 'GUIDE / AI-GENERATED RESPONSE';
      guideAnswerText.textContent = answer;
      guideAnswerSource.href = 'https://www.linkedin.com/in/ahmedshokr';
      guideStatus.textContent = 'AI-generated response. Please verify important details.';
    } catch (error) {
      if (error && error.name === 'AbortError') {
        guideStatus.textContent = 'Canceled. No answer was generated.';
      } else {
        console.error('On-device AI guide failed:', error);
        guideStatus.textContent = `The AI guide could not answer: ${(error && error.message) || String(error)}`;
      }
    } finally {
      try {
        if (session) session.destroy();
      } catch (error) {
        console.error('Could not release the on-device AI session:', error);
        guideStatus.textContent = 'The browser could not release the AI session. Reload the page to try again.';
      }
      controller = undefined;
      guideCancel.hidden = true;
      setControls(true);
      guideSuggestions.forEach((button) => { button.disabled = false; });
    }
  });
}

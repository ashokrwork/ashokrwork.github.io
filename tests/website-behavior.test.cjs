const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'script.js'), 'utf8');

class Element {
  constructor(dataset = {}) {
    this.dataset = dataset;
    this.events = {};
    this.attributes = {};
    this.style = { setProperty() {}, removeProperty() {} };
    this.disabled = false;
    this.hidden = false;
    this.textContent = '';
    this.value = '';
  }
  addEventListener(name, callback) { this.events[name] = callback; }
  setAttribute(name, value) { this.attributes[name] = value; }
  focus() { this.focused = true; }
  fire(name, event = {}) { return this.events[name]({ preventDefault() {}, ...event }); }
}

async function setup(model) {
  const selectors = Object.fromEntries([
    '.hero', '.blueprint-controls', '.blueprint-note', '.blueprint-insight-label',
    '.hero-art', '.blueprint', '.guide-form', '.guide-submit', '.guide-cancel',
    '.guide-status', '.guide-answer', '.guide-answer-label', '.guide-answer-text',
    '.guide-answer-source', '.guide-source-label'
  ].map((selector) => [selector, new Element()]));
  const question = new Element();
  question.disabled = true;
  selectors['.guide-submit'].disabled = true;
  const layers = ['data', 'ai', 'people'].map((layer) => new Element({ layer }));
  const suggestions = [new Element({
    question: 'What is Ahmed’s approach?',
    answer: 'A prepared answer.',
    source: 'https://www.linkedin.com/in/ahmedshokr'
  })];
  const document = {
    getElementById(id) { return id === 'year' ? new Element() : id === 'guide-question' ? question : null; },
    querySelector(selector) { return selectors[selector] || null; },
    querySelectorAll(selector) {
      if (selector === '.blueprint-tabs button') return layers;
      if (selector === '.guide-suggestions button') return suggestions;
      return [];
    }
  };
  const context = {
    document,
    window: { matchMedia: () => ({ matches: false, addEventListener() {} }) },
    LanguageModel: model,
    AbortController,
    console: { error() {} }
  };
  vm.runInNewContext(source, context);
  await new Promise((resolve) => setImmediate(resolve));
  return { selectors, question, layers, suggestions };
}

test('blueprint buttons update the selected layer and accessible text', async () => {
  const { selectors, layers } = await setup(undefined);
  layers[1].fire('click');
  assert.equal(selectors['.hero'].dataset.layer, 'ai');
  assert.equal(selectors['.blueprint-insight-label'].textContent, '02 / THE POSSIBILITY');
  assert.equal(layers[1].attributes['aria-pressed'], 'true');
  assert.equal(layers[0].attributes['aria-pressed'], 'false');
});

test('unavailable browser exposes a clear guide status', async () => {
  const { selectors, suggestions } = await setup(undefined);
  assert.match(selectors['.guide-status'].textContent, /unavailable in this browser/i);
  assert.equal(selectors['.guide-submit'].disabled, true);
  assert.equal(suggestions[0].disabled, false);
  suggestions[0].fire('click');
  assert.equal(selectors['.guide-answer-label'].textContent, 'GUIDE / PREPARED ANSWER');
  assert.equal(selectors['.guide-answer-text'].textContent, 'A prepared answer.');
  assert.equal(selectors['.guide-source-label'].textContent, 'VIEW SOURCE');
});

test('available model responds using the public context and releases its session', async () => {
  let created;
  let prompted;
  let destroyed = false;
  const model = {
    availability: async () => 'available',
    create(options) {
      created = options;
      return Promise.resolve({
        async prompt(question) { prompted = question; return '<example> AI response'; },
        destroy() { destroyed = true; }
      });
    }
  };
  const { selectors, question, suggestions } = await setup(model);
  assert.equal(selectors['.guide-submit'].disabled, false);
  suggestions[0].fire('click');
  assert.equal(question.value, 'What is Ahmed’s approach?');
  await selectors['.guide-form'].fire('submit');
  assert.equal(prompted, question.value);
  assert.match(created.initialPrompts[0].content, /only the public facts/);
  assert.match(created.initialPrompts[0].content, /Gulf Business Machines/);
  assert.match(created.initialPrompts[0].content, /Texas McCombs/);
  assert.match(created.initialPrompts[0].content, /LINKdotNET/);
  assert.equal(selectors['.guide-answer-text'].textContent, '<example> AI response');
  assert.equal(selectors['.guide-answer-label'].textContent, 'GUIDE / AI-GENERATED RESPONSE');
  assert.equal(selectors['.guide-source-label'].textContent, 'VIEW PROFILE');
  assert.equal(selectors['.guide-answer'].hidden, false);
  assert.equal(destroyed, true);
  assert.equal(selectors['.guide-submit'].disabled, false);
  suggestions[0].fire('click');
  assert.equal(selectors['.guide-source-label'].textContent, 'VIEW SOURCE');
});

test('canceling a model download restores controls and reports cancellation', async () => {
  const model = {
    availability: async () => 'downloadable',
    create({ signal }) {
      return new Promise((resolve, reject) => {
        signal.addEventListener('abort', () => reject(Object.assign(new Error('Canceled'), { name: 'AbortError' })));
      });
    }
  };
  const { selectors, question } = await setup(model);
  question.value = 'What does Ahmed do?';
  const pending = selectors['.guide-form'].fire('submit');
  assert.equal(selectors['.guide-cancel'].hidden, false);
  selectors['.guide-cancel'].fire('click');
  await pending;
  assert.match(selectors['.guide-status'].textContent, /canceled/i);
  assert.equal(selectors['.guide-submit'].disabled, false);
  assert.equal(selectors['.guide-cancel'].hidden, true);
});

test('model failures are surfaced and do not leave the form disabled', async () => {
  const model = {
    availability: async () => 'available',
    create: async () => { throw new Error('Model startup failed'); }
  };
  const { selectors, question } = await setup(model);
  question.value = 'What does Ahmed do?';
  await selectors['.guide-form'].fire('submit');
  assert.match(selectors['.guide-status'].textContent, /Model startup failed/);
  assert.equal(selectors['.guide-submit'].disabled, false);
});

test('session cleanup failures are surfaced without leaving the form disabled', async () => {
  const model = {
    availability: async () => 'available',
    create: async () => ({
      prompt: async () => 'A response',
      destroy() { throw new Error('Cleanup failed'); }
    })
  };
  const { selectors, question } = await setup(model);
  question.value = 'What does Ahmed do?';
  await selectors['.guide-form'].fire('submit');
  assert.match(selectors['.guide-status'].textContent, /could not release/i);
  assert.equal(selectors['.guide-submit'].disabled, false);
});

test('whitespace-only questions show an actionable message', async () => {
  const model = { availability: async () => 'available', create() { throw new Error('Must not start'); } };
  const { selectors, question } = await setup(model);
  question.value = '   ';
  await selectors['.guide-form'].fire('submit');
  assert.match(selectors['.guide-status'].textContent, /enter a question/i);
  assert.equal(question.focused, true);
});

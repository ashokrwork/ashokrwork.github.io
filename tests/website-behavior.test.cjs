const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = ['script.js', 'guide.js']
  .map((file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8'))
  .join('\n');
const markdownit = require('../vendor/markdown-it.min.js');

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
  get textContent() { return this._textContent; }
  set textContent(value) { this._textContent = value; this._innerHTML = ''; }
  get innerHTML() { return this._innerHTML; }
  set innerHTML(value) { this._innerHTML = value; this._textContent = ''; }
  addEventListener(name, callback) { this.events[name] = callback; }
  setAttribute(name, value) { this.attributes[name] = value; }
  focus() { this.focused = true; }
  fire(name, event = {}) { return this.events[name]({ preventDefault() {}, ...event }); }
}

async function setup(model, markdownParser = markdownit) {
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
    window: { addEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }) },
    LanguageModel: model,
    markdownit: markdownParser,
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
  assert.match(selectors['.guide-answer-text'].innerHTML, /&lt;example&gt; AI response/);
  assert.equal(selectors['.guide-answer-label'].textContent, 'GUIDE / AI-GENERATED RESPONSE');
  assert.equal(selectors['.guide-source-label'].textContent, 'VIEW PROFILE (NOT A CITATION)');
  assert.equal(selectors['.guide-answer'].hidden, false);
  assert.equal(destroyed, true);
  assert.equal(selectors['.guide-submit'].disabled, false);
  suggestions[0].fire('click');
  assert.equal(selectors['.guide-source-label'].textContent, 'VIEW SOURCE');
});

test('AI Markdown renders as structured HTML without activating untrusted content', async () => {
  const model = {
    availability: async () => 'available',
    create: async () => ({
      prompt: async () => '# Career\n\n**Data** and *AI*\n\n- First\n- Second\n\n1. One\n2. Two\n\n[Profile](https://www.linkedin.com/in/ahmedshokr)\n\n[Unverified](https://example.com)\n\n<script>alert(1)</script>\n\n![tracker](https://example.com/pixel)\n\n[bad](javascript:alert(1))\n\n[data](data:image/png;base64,AAAA)',
      destroy() {}
    })
  };
  const { selectors, question, suggestions } = await setup(model);
  question.value = 'Tell me about Ahmed';
  await selectors['.guide-form'].fire('submit');
  const html = selectors['.guide-answer-text'].innerHTML;
  assert.match(html, /<h1>Career<\/h1>/);
  assert.match(html, /<strong>Data<\/strong> and <em>AI<\/em>/);
  assert.match(html, /<ul>[\s\S]*<li>First<\/li>[\s\S]*<li>Second<\/li>[\s\S]*<\/ul>/);
  assert.match(html, /<ol>[\s\S]*<li>One<\/li>[\s\S]*<li>Two<\/li>[\s\S]*<\/ol>/);
  assert.match(html, /<a href="https:\/\/www\.linkedin\.com\/in\/ahmedshokr">Profile<\/a>/);
  assert.doesNotMatch(html, /href="https:\/\/example\.com"/);
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(html, /<script|<img|href="(?:javascript|data):/i);
  suggestions[0].fire('click');
  assert.equal(selectors['.guide-answer-text'].textContent, 'A prepared answer.');
  assert.equal(selectors['.guide-answer-text'].innerHTML, '');
});

test('missing Markdown parser reports that the response is plain text', async () => {
  const model = {
    availability: async () => 'available',
    create: async () => ({ prompt: async () => '**Plain text**', destroy() {} })
  };
  const { selectors, question } = await setup(model, null);
  question.value = 'Tell me about Ahmed';
  await selectors['.guide-form'].fire('submit');
  assert.equal(selectors['.guide-answer-text'].textContent, '**Plain text**');
  assert.match(selectors['.guide-status'].textContent, /plain text.*formatting could not load/i);
});

test('cached model progress events do not claim a download on repeated questions', async () => {
  const statuses = [];
  let availabilityChecks = 0;
  let selectors;
  const model = {
    availability: async () => { availabilityChecks++; return 'available'; },
    create({ monitor }) {
      let onProgress;
      monitor({
        addEventListener(name, callback) { onProgress = callback; }
      });
      return new Promise((resolve) => setImmediate(() => {
        for (const loaded of [0, 1]) {
          onProgress({ loaded });
          statuses.push(selectors['.guide-status'].textContent);
        }
        resolve({ prompt: async () => 'A response', destroy() {} });
      }));
    }
  };
  const page = await setup(model);
  selectors = page.selectors;
  page.question.value = 'What does Ahmed do?';
  await selectors['.guide-form'].fire('submit');
  await selectors['.guide-form'].fire('submit');
  assert.equal(availabilityChecks, 3);
  assert.equal(statuses.length, 4);
  assert.ok(statuses.every((status) => !/downloading/i.test(status)));
});

test('download progress is shown only until the model becomes available', async () => {
  const statuses = [];
  let installed = false;
  let firstProgress;
  let selectors;
  const model = {
    availability: async () => installed ? 'available' : 'downloadable',
    create({ monitor }) {
      let onProgress;
      monitor({
        addEventListener(name, callback) {
          onProgress = callback;
          if (!installed) firstProgress = callback;
        }
      });
      return new Promise((resolve) => setImmediate(() => {
        for (const loaded of [0.25, 1]) {
          onProgress({ loaded });
          statuses.push(selectors['.guide-status'].textContent);
        }
        installed = true;
        resolve({ prompt: async () => 'A response', destroy() {} });
      }));
    }
  };
  const page = await setup(model);
  selectors = page.selectors;
  page.question.value = 'What does Ahmed do?';
  await selectors['.guide-form'].fire('submit');
  firstProgress({ loaded: 0.5 });
  assert.match(selectors['.guide-status'].textContent, /AI-generated response/i);
  await selectors['.guide-form'].fire('submit');
  assert.match(statuses[0], /downloading.*25%/i);
  assert.match(statuses[1], /^loading/i);
  assert.ok(statuses.slice(2).every((status) => !/downloading/i.test(status)));
});

test('canceling a model download restores controls and reports cancellation', async () => {
  let started = false;
  const model = {
    availability: async () => 'downloadable',
    create({ signal }) {
      started = true;
      return new Promise((resolve, reject) => {
        signal.addEventListener('abort', () => reject(Object.assign(new Error('Canceled'), { name: 'AbortError' })));
      });
    }
  };
  const { selectors, question } = await setup(model);
  question.value = 'What does Ahmed do?';
  const pending = selectors['.guide-form'].fire('submit');
  assert.equal(selectors['.guide-cancel'].hidden, false);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(started, true);
  selectors['.guide-cancel'].fire('click');
  await pending;
  assert.match(selectors['.guide-status'].textContent, /canceled/i);
  assert.equal(selectors['.guide-submit'].disabled, false);
  assert.equal(selectors['.guide-cancel'].hidden, true);
});

test('canceling while checking availability does not start a session', async () => {
  let checks = 0;
  let resolveAvailability;
  let started = false;
  const model = {
    availability() {
      checks++;
      return checks === 1 ? Promise.resolve('available') : new Promise((resolve) => { resolveAvailability = resolve; });
    },
    create() {
      started = true;
      return Promise.resolve({ prompt: async () => 'A response', destroy() {} });
    }
  };
  const { selectors, question } = await setup(model);
  question.value = 'What does Ahmed do?';
  const pending = selectors['.guide-form'].fire('submit');
  selectors['.guide-cancel'].fire('click');
  resolveAvailability('available');
  await pending;
  assert.equal(started, false);
  assert.match(selectors['.guide-status'].textContent, /canceled/i);
  assert.equal(selectors['.guide-submit'].disabled, false);
});

test('model becoming unavailable disables free-form questions but leaves prepared answers usable', async () => {
  let checks = 0;
  const model = {
    availability: async () => ++checks === 1 ? 'available' : 'unavailable',
    create() { throw new Error('Must not start'); }
  };
  const { selectors, question, suggestions } = await setup(model);
  question.value = 'What does Ahmed do?';
  await selectors['.guide-form'].fire('submit');
  assert.match(selectors['.guide-status'].textContent, /unavailable/i);
  assert.equal(selectors['.guide-submit'].disabled, true);
  assert.equal(suggestions[0].disabled, false);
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

test('English site exposes the new sections and a working Arabic page link', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.match(html, /id="services"/);
  assert.match(html, /id="insights"/);
  assert.equal((html.match(/class="service-card"/g) || []).length, 3);
  assert.equal((html.match(/class="insight-card"/g) || []).length, 2);
  assert.equal((html.match(/class="case-diagram"/g) || []).length, 3);
  assert.match(html, /href="ar\/index\.html"[^>]*hreflang="ar"/);
  assert.ok(fs.existsSync(path.join(__dirname, '..', 'ar', 'index.html')));
});

test('Arabic page supports RTL, links back, and identifies the English-only guide', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'ar', 'index.html'), 'utf8');
  assert.match(html, /<html lang="ar" dir="rtl">/);
  assert.match(html, /href="\.\.\/index\.html"[^>]*hreflang="en"/);
  assert.match(html, /href="\.\.\/index\.html#guide"[^>]*>[^<]*<span[^>]*>.*?<\/span>[^<]*باللغة الإنجليزية فقط/s);
  for (const id of ['services', 'work', 'insights', 'story', 'contact']) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  assert.equal((html.match(/class="case-diagram"/g) || []).length, 3);
});

test('blog indexes expose reciprocal language links and the existing archive', () => {
  const english = fs.readFileSync(path.join(__dirname, '..', 'blog', 'index.html'), 'utf8');
  const arabic = fs.readFileSync(path.join(__dirname, '..', 'ar', 'blog', 'index.html'), 'utf8');
  assert.match(english, /rel="canonical" href="https:\/\/shokr\.io\/blog\/"/);
  assert.match(arabic, /rel="canonical" href="https:\/\/shokr\.io\/ar\/blog\/"/);
  assert.match(english, /hreflang="ar" href="https:\/\/shokr\.io\/ar\/blog\/"/);
  assert.match(arabic, /hreflang="en" href="https:\/\/shokr\.io\/blog\/"/);
  assert.match(arabic, /<html lang="ar" dir="rtl">/);
  for (const html of [english, arabic]) {
    assert.match(html, /id="blog-posts"/);
    assert.match(html, /linkedin\.com\/pulse\/from-ai-experimentation-enterprise-trust/);
    assert.match(html, /linkedin\.com\/pulse\/data-protection-officer-architect/);
  }
});

test('website-building article has matching bilingual navigation and metadata', () => {
  const slug = 'building-my-website-with-github-copilot';
  const english = fs.readFileSync(path.join(__dirname, '..', 'blog', slug, 'index.html'), 'utf8');
  const arabic = fs.readFileSync(path.join(__dirname, '..', 'ar', 'blog', slug, 'index.html'), 'utf8');
  const englishUrl = `https://shokr.io/blog/${slug}/`;
  const arabicUrl = `https://shokr.io/ar/blog/${slug}/`;
  for (const [html, canonical, otherPath] of [
    [english, englishUrl, `/ar/blog/${slug}/`],
    [arabic, arabicUrl, `/blog/${slug}/`]
  ]) {
    assert.ok(html.includes(`rel="canonical" href="${canonical}"`));
    assert.ok(html.includes(`hreflang="en" href="${englishUrl}"`));
    assert.ok(html.includes(`hreflang="ar" href="${arabicUrl}"`));
    assert.ok(html.includes(`class="blog-language" href="${otherPath}"`));
    assert.match(html, /<article class="post-content">/);
    assert.match(html, /<time datetime="2026-12-25">/);
  }
  assert.match(arabic, /<html lang="ar" dir="rtl">/);
  for (const [indexPath, articlePath] of [
    [['blog', 'index.html'], `/blog/${slug}/`],
    [['ar', 'blog', 'index.html'], `/ar/blog/${slug}/`]
  ]) {
    const index = fs.readFileSync(path.join(__dirname, '..', ...indexPath), 'utf8');
    assert.ok(index.includes(`href="${articlePath}"`));
    assert.doesNotMatch(index, /class="blog-empty"/);
  }
});

test('agentic enterprise article has bilingual routes and excludes the LinkedIn draft', () => {
  const slug = 'when-software-gets-a-new-kind-of-user';
  const enUrl = `https://shokr.io/blog/${slug}/`;
  const arUrl = `https://shokr.io/ar/blog/${slug}/`;
  for (const [prefix, lang, canonical, otherPath] of [
    ['', 'en', enUrl, `/ar/blog/${slug}/`],
    ['ar', 'ar', arUrl, `/blog/${slug}/`]
  ]) {
    const html = fs.readFileSync(path.join(__dirname, '..', prefix, 'blog', slug, 'index.html'), 'utf8');
    const index = fs.readFileSync(path.join(__dirname, '..', prefix, 'blog', 'index.html'), 'utf8');
    assert.ok(html.includes(`rel="canonical" href="${canonical}"`));
    assert.ok(html.includes(`hreflang="en" href="${enUrl}"`));
    assert.ok(html.includes(`hreflang="ar" href="${arUrl}"`));
    assert.ok(html.includes(`href="${otherPath}" lang="${lang === 'en' ? 'ar' : 'en'}"`));
    assert.ok(index.includes(`href="/${prefix ? prefix + '/' : ''}blog/${slug}/"`));
    assert.match(html, new RegExp(`<article id="article-${lang}"[^>]*>\\s*<header`));
    assert.doesNotMatch(html, /review-package|LinkedIn draft|Proposed first comment/);
    assert.match(html, /src="\/favicon\.svg"/);
  }
});

test('all public page types load the shared analytics consent interface', () => {
  for (const file of [
    'index.html', 'ar/index.html', 'experience.html', 'blog/index.html', 'ar/blog/index.html',
    'blog/building-my-website-with-github-copilot/index.html',
    'ar/blog/building-my-website-with-github-copilot/index.html',
    'blog/when-software-gets-a-new-kind-of-user/index.html',
    'ar/blog/when-software-gets-a-new-kind-of-user/index.html'
  ]) {
    const html = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
    assert.match(html, /href="\/analytics-consent\.css\?v=1"/, file);
    assert.match(html, /src="\/analytics-consent\.js\?v=1" defer/, file);
    assert.match(html, /script-src 'self' https:\/\/www\.googletagmanager\.com/, file);
  }
});

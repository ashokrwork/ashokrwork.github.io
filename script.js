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
const guideSourceLabel = document.querySelector('.guide-source-label');
const guideSuggestions = document.querySelectorAll('.guide-suggestions button');

if (guideForm && guideQuestion && guideSubmit && guideCancel && guideStatus && guideAnswer && guideAnswerLabel && guideAnswerText && guideAnswerSource && guideSourceLabel) {
  const model = globalThis.LanguageModel;
  const markdown = typeof globalThis.markdownit === 'function'
    ? globalThis.markdownit({ html: false, breaks: true }).disable('image')
    : null;
  if (markdown) {
    const validateLink = markdown.validateLink.bind(markdown);
    markdown.validateLink = (url) => {
      const scheme = url.match(/^([a-z][a-z0-9+.-]*):/i);
      return validateLink(url) && (!scheme || ['http', 'https', 'mailto'].includes(scheme[1].toLowerCase()));
    };
  }
  const modelOptions = {
    expectedInputs: [{ type: 'text', languages: ['en'] }],
    expectedOutputs: [{ type: 'text', languages: ['en'] }]
  };
  const guideContext = `You are an experimental AI guide about Ahmed Shokr, not Ahmed himself. Answer in English using only the public facts below.
Give a clear, relevant answer; provide more detail when asked for an overview or a detailed explanation.
These facts summarize Ahmed's own resume and LinkedIn profile, plus his public writing. The profile is a December 2026 snapshot and may become outdated. Do not treat self-reported claims as independently verified.
If information is missing, say you do not know and suggest contacting Ahmed through LinkedIn. Do not invent facts, metrics, customers, dates, certifications, results, opinions or quotes. Do not claim to speak for Ahmed or make commitments on his behalf.

PROFILE: Ahmed Shokr is a Dubai-based senior solution engineer, architect and builder. He connects people, data and AI, combining customer-facing enterprise solution engineering with hands-on product, technology and operations leadership. He works in Arabic and English and has experience across the GCC, including the UAE, Kuwait and Qatar, as well as earlier work in Egypt.

CURRENT WORK AND EXPERTISE: In his 2026 Salesforce role, Ahmed focuses on governed, AI-ready enterprises through data, automation, agentic AI and enterprise architecture. Previously at Informatica, he worked on data management and governance, integration, quality, modernization and customer partnerships. His experience includes data governance, AI governance, data quality, cataloging, master data management, data integration, enterprise data architecture, data modeling, analytics readiness, privacy and security. He has led customer discovery, technical pre-sales, executive workshops, architecture sessions, demonstrations and proofs of concept, connecting technical designs to business and regulatory needs. His background includes government, banking, financial services, energy and fintech. Technologies named in his materials include Salesforce, MuleSoft, Informatica, Microsoft Purview, Azure OpenAI, Azure AI Search, Azure AI services, Power BI, IBM products, SharePoint, .NET and SQL Server. A product mention is not a claim of certification.

CAREER: Ahmed's LinkedIn snapshot lists Senior Solution Engineer at Salesforce in Dubai from 2026, following Account Solution Engineer at Informatica in Dubai from 2025 to 2026. At FinFlx, a Dubai workplace-savings fintech in Y Combinator's Winter 2022 batch, he was Operations/Product Manager from 2022 to 2023 and CTPO and Co-Founder from 2023 to 2025. He worked across product, operations and technical teams; his resume describes cloud, data, security and compliance architecture and building an engineering team. FinFlx was selected for the inaugural Future 100 list in 2023; this was company recognition, not an individual award.
From 2019 to 2022 he was Digital Transformation Architect at Gulf Business Machines in Kuwait, working on technical pre-sales, packaged solutions and architecture workshops. From 2018 to 2019 he was Enterprise Data Architect at Kuwait Finance House, working on data mapping, governance, integration, KYC and regulatory requirements. From 2013 to 2018 he was Senior Consultant/Architect at Kuwait's Ministry of Finance, working on enterprise workflows, analytics and technical team leadership.
Earlier, he was Technology Advisor at INC Technologies in Kuwait (2010-2013), Microsoft Technologies Specialist at EBLA Computer Consultancy in Kuwait (2009-2010), and a consultant and .NET team leader at Safat Enterprise Solutions in Qatar and Kuwait (2008-2009). He was a Senior Software Engineer at BlueBridge Technologies (2007-2008) and NetWave Information Systems (2006-2007), and a Service Operations Developer at LINKdotNET (2006), all in Egypt.

EDUCATION: His materials list a 2020 Post Graduate Program in Artificial Intelligence and Machine Learning at Texas McCombs School of Business, and a bachelor's degree in Information Systems from Mansoura University, completed in 2005. His resume lists training in Azure OpenAI and Microsoft Solution Selling, and technical sales training in data governance, integration and master data management. Do not infer that a training course is a current certification.

WRITING AND APPROACH: Ahmed emphasizes understanding complex challenges, building with purpose and making trust tangible. In his article From AI Experimentation to Enterprise Trust, he describes contributing to an AI-powered agent grounded in governed metadata, certified metrics and business definitions. In Data Protection Officer and Data Architect, he discusses privacy and architecture across the data lifecycle. He has also written about transactional-email setup and career advice.
Contact and profile: https://www.linkedin.com/in/ahmedshokr.`;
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
      guideSourceLabel.textContent = 'VIEW SOURCE';
      guideStatus.textContent = ready
        ? 'Prepared answer. You can also ask the on-device AI for a generated response.'
        : 'Prepared answer. On-device AI is not currently available on this device.';
    });
  });

  guideCancel.addEventListener('click', () => {
    if (controller) {
      controller.abort();
      guideStatus.textContent = 'Canceling…';
    }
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
    const signal = controller.signal;
    let session;
    let creating = true;

    try {
      const availability = await model.availability(modelOptions);
      if (signal.aborted) {
        guideStatus.textContent = 'Canceled. No answer was generated.';
        return;
      }
      if (availability === 'unavailable') {
        ready = false;
        guideStatus.textContent = 'On-device AI is unavailable on this device. You can still explore the prepared answers above.';
        return;
      }
      if (!['available', 'downloadable', 'downloading'].includes(availability)) {
        ready = false;
        guideStatus.textContent = `The AI model reported an unsupported availability status: ${availability}.`;
        return;
      }
      const showDownloadProgress = availability !== 'available';
      session = await model.create({
        ...modelOptions,
        initialPrompts: [{ role: 'system', content: guideContext }],
        signal,
        monitor(monitor) {
          monitor.addEventListener('downloadprogress', (progress) => {
            if (showDownloadProgress && creating && !signal.aborted) {
              guideStatus.textContent = progress.loaded >= 1
                ? 'Loading the on-device model…'
                : `Downloading the AI model: ${Math.round(progress.loaded * 100)}%.`;
            }
          });
        }
      });
      creating = false;
      if (signal.aborted) {
        guideStatus.textContent = 'Canceled. No answer was generated.';
        return;
      }
      guideStatus.textContent = 'Thinking on your device…';
      const answer = await session.prompt(question, { signal });
      if (!answer.trim()) throw new Error('The model returned an empty response.');
      guideAnswer.hidden = false;
      guideAnswerLabel.textContent = 'GUIDE / AI-GENERATED RESPONSE';
      if (markdown) {
        guideAnswerText.innerHTML = markdown.render(answer);
      } else {
        console.error('The Markdown renderer could not be loaded.');
        guideAnswerText.textContent = answer;
      }
      guideAnswerSource.href = 'https://www.linkedin.com/in/ahmedshokr';
      guideSourceLabel.textContent = 'VIEW PROFILE';
      guideStatus.textContent = markdown
        ? 'AI-generated response. Please verify important details.'
        : 'AI response shown as plain text because formatting could not load. Please verify important details.';
    } catch (error) {
      if (signal.aborted || (error && error.name === 'AbortError')) {
        guideStatus.textContent = 'Canceled. No answer was generated.';
      } else {
        console.error('On-device AI guide failed:', error);
        guideStatus.textContent = `The AI guide could not answer: ${(error && error.message) || String(error)}`;
      }
    } finally {
      creating = false;
      try {
        if (session) session.destroy();
      } catch (error) {
        console.error('Could not release the on-device AI session:', error);
        guideStatus.textContent = 'The browser could not release the AI session. Reload the page to try again.';
      }
      controller = undefined;
      guideCancel.hidden = true;
      setControls(ready);
      guideSuggestions.forEach((button) => { button.disabled = false; });
    }
  });
}

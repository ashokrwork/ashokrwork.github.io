const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }, testInfo) => {
  page.on('requestfailed', (request) => console.error(`Request failed: ${request.url()} (${request.failure()?.errorText})`));
  page.on('pageerror', (error) => console.error(`Page error: ${error.message}`));
  if (!testInfo.tags.includes('@consent')) {
    await page.addInitScript(() => localStorage.setItem('shokr-analytics-consent', 'denied'));
  }
});

test('English and Arabic pages navigate and render at mobile and desktop widths', async ({ page }) => {
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.locator('#services .service-card')).toHaveCount(3);
    await expect(page.locator('#insights .insight-card')).toHaveCount(2);
    await expect(page.locator('.hero-person img')).toHaveJSProperty('complete', true);
    await expect(page.locator('.hero-person img')).toHaveJSProperty('naturalWidth', 128);
    await page.locator('.story-portrait').scrollIntoViewIfNeeded();
    await expect(page.locator('.story-portrait')).toHaveJSProperty('naturalWidth', 800);
    const portraitFits = await page.locator('.story-art').evaluate((figure) => {
      const image = figure.querySelector('img').getBoundingClientRect();
      const frame = figure.getBoundingClientRect();
      return image.width === frame.width && image.height === frame.height;
    });
    expect(portraitFits).toBe(true);
    await expect(page.locator('html')).toHaveJSProperty('scrollWidth', await page.locator('html').evaluate((el) => el.clientWidth));

    await page.locator('.language-switch').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('#services')).toBeVisible();
    await expect(page.locator('#insights')).toBeVisible();
    await expect(page.locator('.hero-person img')).toHaveJSProperty('naturalWidth', 128);
    await page.locator('.story-portrait').scrollIntoViewIfNeeded();
    await expect(page.locator('.story-portrait')).toHaveJSProperty('naturalWidth', 800);
    const arabicPortraitFits = await page.locator('.story-art').evaluate((figure) => {
      const image = figure.querySelector('img').getBoundingClientRect();
      const frame = figure.getBoundingClientRect();
      return image.width === frame.width && image.height === frame.height;
    });
    expect(arabicPortraitFits).toBe(true);
    await expect(page.locator('html')).toHaveJSProperty('scrollWidth', await page.locator('html').evaluate((el) => el.clientWidth));
    await page.locator('.language-switch').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  }
});

test('the office banner works on both language pages at desktop and mobile widths', async ({ page }) => {
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    for (const route of ['/', '/ar/']) {
      await page.goto(route);
      const banner = page.locator('.experience-invite');
      await expect(banner).toBeVisible();
      await expect(banner).toHaveAttribute('href', route === '/' ? 'experience.html?lang=en' : '../experience.html?lang=ar');
      if (route === '/ar/') await expect(banner).toContainText('باللغة الإنجليزية');
      const layout = await banner.evaluate((element) => {
        const bannerRect = element.getBoundingClientRect();
        const headerRect = document.querySelector('.site-header').getBoundingClientRect();
        return { top: bannerRect.top, bottom: bannerRect.bottom, headerTop: headerRect.top, scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth };
      });
      expect(layout.top).toBe(0);
      expect(layout.headerTop).toBeGreaterThanOrEqual(layout.bottom);
      expect(layout.scrollWidth).toBe(layout.clientWidth);
      await page.locator('.skip-link').focus();
      await page.keyboard.press('Tab');
      await expect(banner).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(/\/experience\.html$/);
      await expect(page.getByRole('heading', { name: 'Step inside my world.' })).toBeVisible();
      await page.getByRole('link', { name: 'Traditional site', exact: true }).click();
      await expect(page).toHaveURL(/\/index\.html$/);
    }
  }
});

test('both language pages retain the same public story sources', async ({ page }) => {
  const sources = async () => page.locator('#work a.case-link').evaluateAll((links) => links.map((link) => link.href).sort());
  await page.goto('/');
  const english = await sources();
  await page.locator('.language-switch').click();
  expect(await sources()).toEqual(english);
});

test('bilingual blog is reachable and switches languages on mobile and desktop', async ({ page }) => {
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.locator('.blog-entry-link').click();
    await expect(page).toHaveURL(/\/blog\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('#blog-posts')).toBeVisible();
    await expect(page.locator('.blog-archive .blog-card')).toHaveCount(2);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://shokr.io/blog/');
    await expect(page.locator('html')).toHaveJSProperty('scrollWidth', await page.locator('html').evaluate((element) => element.clientWidth));
    await page.locator('.blog-language').click();
    await expect(page).toHaveURL(/\/ar\/blog\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('#blog-posts')).toBeVisible();
    await expect(page.locator('.blog-archive .blog-card')).toHaveCount(2);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://shokr.io/ar/blog/');
    await expect(page.locator('html')).toHaveJSProperty('scrollWidth', await page.locator('html').evaluate((element) => element.clientWidth));
    await page.locator('.blog-language').click();
    await expect(page).toHaveURL(/\/blog\/$/);
    await page.locator('.blog-brand').click();
    await expect(page).toHaveURL(/\/index\.html$/);
    await page.goto('/ar/');
    await page.locator('.blog-entry-link').click();
    await expect(page).toHaveURL(/\/ar\/blog\/$/);
    await expect(page.locator('.blog-nav a[href$="lang=ar"]')).toHaveAttribute('href', '../../experience.html?lang=ar');
  }
});

test('articles provide a wider reading area without mobile overflow in both languages', async ({ page }) => {
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const prefix of ['', '/ar']) {
      await page.goto(`${prefix}/blog/building-my-website-with-github-copilot/`);
      const layout = await page.locator('.post-content p').first().evaluate((paragraph) => ({
        textWidth: paragraph.getBoundingClientRect().width,
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth
      }));
      expect(layout.scrollWidth).toBe(layout.clientWidth);
      if (width === 1440) expect(layout.textWidth).toBeGreaterThan(900);
    }
  }
});

test.describe('analytics consent', { tag: '@consent' }, () => {
test('analytics stays off after declining across pages and languages', async ({ page }) => {
  let requests = 0;
  await page.route('https://www.googletagmanager.com/**', async (route) => {
    requests++;
    await route.fulfill({ contentType: 'application/javascript', body: 'window.mockGtmLoaded = true;' });
  });
  await page.goto('/ar/');
  await expect(page.locator('#privacy-title')).toHaveText('ساعدني في تحسين الموقع');
  await expect(page.locator('.privacy-banner')).toBeVisible();
  expect(requests).toBe(0);
  await page.locator('.privacy-actions button').last().click();
  await page.goto('/blog/building-my-website-with-github-copilot/');
  await expect(page.locator('.privacy-settings-button')).toBeVisible();
  await expect(page.locator('.privacy-banner')).toBeHidden();
  await page.goto('/experience.html?lang=ar');
  await expect(page.locator('.privacy-settings-button')).toHaveText('إعدادات الخصوصية');
  expect(requests).toBe(0);
});

test('analytics loads only after acceptance and stops after withdrawal', async ({ page }) => {
  let requests = 0;
  await page.route('https://www.googletagmanager.com/**', async (route) => {
    requests++;
    await route.fulfill({ contentType: 'application/javascript', body: 'window.mockGtmLoaded = true;' });
  });
  await page.goto('/blog/');
  expect(requests).toBe(0);
  await page.locator('.privacy-accept').click();
  await expect.poll(() => requests).toBe(1);
  const consent = await page.evaluate(() => window.dataLayer.map((item) => Array.from(item)));
  expect(consent[0][0]).toBe('consent');
  expect(consent[0][2].analytics_storage).toBe('denied');
  expect(consent[0][2].ad_storage).toBe('denied');
  expect(consent[1][2].analytics_storage).toBe('granted');
  await page.goto('/ar/blog/');
  await expect.poll(() => requests).toBe(2);
  await page.locator('.privacy-settings-button').click();
  await Promise.all([
    page.waitForEvent('load'),
    page.locator('.privacy-actions button').last().click()
  ]);
  await expect(page.locator('.privacy-banner')).toBeHidden();
  expect(requests).toBe(2);
  await page.reload();
  expect(requests).toBe(2);
});

test('storage failures are reported without loading analytics', async ({ page }) => {
  let requests = 0;
  await page.route('https://www.googletagmanager.com/**', async (route) => {
    requests++;
    await route.abort();
  });
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => { throw new Error('Storage unavailable'); };
    Storage.prototype.setItem = () => { throw new Error('Storage unavailable'); };
  });
  await page.goto('/blog/');
  await expect(page.locator('.privacy-error')).toBeVisible();
  await page.locator('.privacy-accept').click();
  await expect(page.locator('.privacy-error')).toBeVisible();
  expect(requests).toBe(0);
});

test('a restored page rechecks consent before keeping analytics active', async ({ page }) => {
  let requests = 0;
  await page.route('https://www.googletagmanager.com/**', async (route) => {
    requests++;
    await route.fulfill({ contentType: 'application/javascript', body: 'window.mockGtmLoaded = true;' });
  });
  await page.goto('/blog/');
  await page.locator('.privacy-accept').click();
  await expect.poll(() => requests).toBe(1);
  await Promise.all([
    page.waitForEvent('load'),
    page.evaluate(() => {
      localStorage.setItem('shokr-analytics-consent', 'denied');
      window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
    })
  ]);
  expect(requests).toBe(1);
  await expect(page.locator('.privacy-settings-button')).toBeVisible();
});
});

test('both language pages reference loadable favicons', async ({ page, request }) => {
  for (const route of ['/', '/ar/']) {
    await page.goto(route);
    for (const [type, pathname] of [['image/svg+xml', '/favicon.svg'], [null, '/favicon.ico']]) {
      const icon = page.locator(type ? `link[rel="icon"][type="${type}"]` : 'link[rel="icon"][href$=".ico"]');
      const url = await icon.evaluate((link) => link.href);
      expect(new URL(url).pathname).toBe(pathname);
      const response = await request.get(url);
      expect(response.ok()).toBe(true);
      expect(response.headers()['content-type']).toContain(type || 'image/x-icon');
      const dimensions = await page.evaluate((src) => new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve([image.naturalWidth, image.naturalHeight]);
        image.onerror = () => reject(new Error(`Unable to load ${src}`));
        image.src = src;
      }), url);
      expect(dimensions[0]).toBeGreaterThan(0);
      expect(dimensions[1]).toBe(dimensions[0]);
    }
  }
});

test('prepared answers work without an on-device model', async ({ page }) => {
  await page.addInitScript(() => { Object.defineProperty(globalThis, 'LanguageModel', { value: undefined }); });
  await page.goto('/');
  await page.getByRole('button', { name: /about ahmed/i }).click();
  await expect(page.locator('.guide-answer')).toBeVisible();
  await expect(page.locator('.guide-answer-label')).toHaveText('GUIDE / PREPARED ANSWER');
  await expect(page.locator('.guide-answer-source')).toHaveAttribute('href', 'https://www.linkedin.com/in/ahmedshokr');
});

test('content security policy blocks inline scripts without blocking site scripts', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.blueprint-controls')).toBeVisible();
  const ran = await page.evaluate(async () => {
    const script = document.createElement('script');
    script.textContent = 'window.inlineScriptRan = true';
    document.body.appendChild(script);
    await new Promise((resolve) => setTimeout(resolve, 50));
    return Boolean(window.inlineScriptRan);
  });
  expect(ran).toBe(false);
});

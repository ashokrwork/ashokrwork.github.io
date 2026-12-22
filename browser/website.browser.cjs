const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  page.on('requestfailed', (request) => console.error(`Request failed: ${request.url()} (${request.failure()?.errorText})`));
  page.on('pageerror', (error) => console.error(`Page error: ${error.message}`));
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

test('both language pages retain the same public story sources', async ({ page }) => {
  const sources = async () => page.locator('#work a.case-link').evaluateAll((links) => links.map((link) => link.href).sort());
  await page.goto('/');
  const english = await sources();
  await page.locator('.language-switch').click();
  expect(await sources()).toEqual(english);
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

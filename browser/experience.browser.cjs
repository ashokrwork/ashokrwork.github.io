const { test, expect } = require('@playwright/test');

test.describe.configure({ timeout: 90000 });

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('shokr-analytics-consent', 'denied'));
});

test('the scene waits for detailed assets while navigation remains usable', async ({ page }) => {
  await page.goto('/');
  const webglAvailable = await page.evaluate(() => {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (context) context.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(context);
  });
  test.skip(!webglAvailable, 'WebGL is unavailable in this browser environment');
  const pending = ['avatar/model.glb', 'Sofa_01/model.gltf'].map((path) => {
    let release;
    let requested;
    return {
      path,
      gate: new Promise((resolve) => { release = resolve; }),
      started: new Promise((resolve) => { requested = resolve; }),
      release: () => release(),
      requested: () => requested()
    };
  });
  for (const asset of pending) {
    await page.route(`**/office-assets/${asset.path}`, async (route) => {
      asset.requested();
      await asset.gate;
      await route.continue();
    });
  }
  await page.goto('/experience.html', { waitUntil: 'domcontentloaded' });
  await Promise.all(pending.map((asset) => asset.started));
  await expect(page.locator('#scene-loading')).toBeVisible();
  await expect(page.locator('#markers')).toHaveCSS('visibility', 'hidden');
  await expect(page.locator('#scene-status')).toContainText('Loading the office');
  await page.locator('[data-destination="career"]').click();
  await expect(page.locator('#detail-title')).toHaveText('A career in motion.');
  pending[0].release();
  await expect(page.locator('#avatar-note')).toBeHidden({ timeout: 45000 });
  await expect(page.locator('#scene-loading')).toBeVisible();
  pending[1].release();
  await expect(page.locator('#scene-loading')).toBeHidden({ timeout: 45000 });
  await expect(page.locator('#scene-status')).toContainText('3D OFFICE', { timeout: 45000 });
});

test('office destinations and scene markers open details and return to the office', async ({ page }) => {
  await page.goto('/experience.html');
  await expect(page.locator('#scene-status')).toContainText('3D OFFICE', { timeout: 45000 });
  await expect(page.locator('#avatar-note')).toBeHidden();
  for (const [key, title] of [
    ['about', 'The human behind the work.'],
    ['career', 'A career in motion.'],
    ['education', 'Always learning.'],
    ['skills', 'Connecting the dots.'],
    ['work', 'Ideas with intent.']
  ]) {
    const button = page.locator(`[data-destination="${key}"]`);
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#detail-title')).toHaveText(title);
    if (key === 'about') await expect(page.locator('#detail-portrait')).toBeVisible();
    else await expect(page.locator('#detail-portrait')).toBeHidden();
    await expect(page.locator('#detail-title')).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(page.locator('#detail')).toBeHidden();
    await expect(button).toBeFocused();
  }
  await page.locator('.marker', { hasText: 'SKILLS + AI' }).click();
  await expect(page.locator('#detail-title')).toHaveText('Connecting the dots.');
  await page.getByRole('button', { name: 'Back to office', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Step inside my world.' })).toBeVisible();
  await page.getByRole('link', { name: 'Traditional site', exact: true }).click();
  await expect(page).toHaveURL(/\/index\.html$/);
  await expect(page.locator('.experience-invite')).toHaveAttribute('href', 'experience.html?lang=en');
});

test('camera travels smoothly between destinations and adapts to a new selection', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/experience.html');
  await expect(page.locator('#scene-loading')).toBeHidden({ timeout: 45000 });
  test.skip(!(await page.locator('#scene').isVisible()), 'WebGL is unavailable in this browser environment');
  await page.evaluate(() => {
    const lookAt = THREE.Object3D.prototype.lookAt;
    THREE.Object3D.prototype.lookAt = function(...args) {
      if (this.isPerspectiveCamera) window.officeTestCamera = this;
      return lookAt.apply(this, args);
    };
  });
  await expect.poll(() => page.evaluate(() => Boolean(window.officeTestCamera))).toBe(true);
  const position = () => page.evaluate(() => window.officeTestCamera.position.toArray());
  const distance = (a, b) => Math.hypot(...a.map((value, index) => value - b[index]));
  const start = await position();
  await page.locator('[data-destination="career"]').click();
  await page.waitForTimeout(300);
  await expect(page.locator('#travel-notice')).toContainText('CAREER');
  await expect(page.locator('#detail')).toBeHidden();
  const during = await position();
  await page.waitForTimeout(2500);
  const career = await position();
  await expect(page.locator('#travel-notice')).toBeHidden();
  await expect(page.locator('#detail-title')).toHaveText('A career in motion.');
  await expect(page.locator('#detail')).toBeVisible();
  expect(distance(start, during)).toBeGreaterThan(0.01);
  expect(distance(during, career)).toBeGreaterThan(0.1);
  expect(distance(career, [-2.4, 3, 2.2])).toBeLessThan(0.05);
  await page.locator('[data-destination="work"]').click();
  await page.waitForTimeout(300);
  const [beforeChange, afterChange] = await page.evaluate(() => {
    const before = window.officeTestCamera.position.toArray();
    document.querySelector('[data-destination="education"]').click();
    return [before, window.officeTestCamera.position.toArray()];
  });
  expect(distance(beforeChange, afterChange)).toBe(0);
  await page.waitForTimeout(2500);
  const education = await position();
  await expect(page.locator('#detail-title')).toHaveText('Always learning.');
  await expect(page.locator('#detail')).toBeVisible();
  expect(distance(afterChange, education)).toBeGreaterThan(0.1);
  expect(distance(education, [3.9, 3.1, 2])).toBeLessThan(0.05);
  await page.locator('.back-button').click();
  await page.waitForTimeout(2500);
  expect(distance(await position(), start)).toBeLessThan(0.05);
});

test('reduced motion moves the camera to its destination without an animated journey', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/experience.html');
  await expect(page.locator('#scene-loading')).toBeHidden({ timeout: 45000 });
  test.skip(!(await page.locator('#scene').isVisible()), 'WebGL is unavailable in this browser environment');
  await page.evaluate(() => {
    const lookAt = THREE.Object3D.prototype.lookAt;
    THREE.Object3D.prototype.lookAt = function(...args) {
      if (this.isPerspectiveCamera) window.officeTestCamera = this;
      return lookAt.apply(this, args);
    };
  });
  await expect.poll(() => page.evaluate(() => Boolean(window.officeTestCamera))).toBe(true);
  const start = await page.evaluate(() => window.officeTestCamera.position.toArray());
  await page.locator('[data-destination="career"]').click();
  await expect(page.locator('#detail')).toBeVisible();
  await expect(page.locator('#travel-notice')).toBeHidden();
  const immediately = await page.evaluate(() => window.officeTestCamera.position.toArray());
  await page.waitForTimeout(400);
  const later = await page.evaluate(() => window.officeTestCamera.position.toArray());
  expect(immediately).not.toEqual(start);
  expect(immediately).toEqual(later);
});

test('language follows both sites and can be switched while viewing details', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      return type.includes('webgl') ? null : original.call(this, type, ...args);
    };
  });
  await page.goto('/ar/');
  await page.locator('.experience-invite').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('#scene-status')).toContainText('غير متاح');
  await page.locator('[data-destination="career"]').click();
  await expect(page.locator('#detail-title')).toHaveText('مسيرة متجددة.');
  await expect(page.locator('#detail-list li')).toHaveCount(7);
  await expect(page.locator('#detail-link')).toHaveAttribute('href', 'ar/index.html#journey-title');
  await page.locator('.experience-language').click();
  await expect(page).toHaveURL(/lang=en/);
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(page.locator('#detail-title')).toHaveText('A career in motion.');
  await expect(page.locator('#scene-status')).toContainText('3D view unavailable');
  await expect(page.locator('[data-destination="career"]')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('.classic-link').click();
  await expect(page).toHaveURL(/\/index\.html$/);
  await page.locator('.experience-invite').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.locator('.experience-language').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await page.locator('.classic-link').click();
  await expect(page).toHaveURL(/\/ar\/index\.html$/);
});

test('Arabic office navigation and details fit narrow screens', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/experience.html?lang=ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  expect(await page.locator('html').evaluate((element) => element.scrollWidth)).toBe(320);
  for (const key of ['about', 'career', 'education', 'skills', 'work']) {
    await page.locator(`[data-destination="${key}"]`).click();
    await expect(page.locator('#detail')).toBeVisible();
    await expect(page.locator('#detail-link')).toHaveAttribute('href', /^ar\/index\.html#/);
    const layout = await page.evaluate(() => ({
      detail: document.querySelector('#detail').getBoundingClientRect().toJSON(),
      navigation: document.querySelector('#explore').getBoundingClientRect().toJSON(),
      width: document.documentElement.scrollWidth
    }));
    expect(layout.width).toBe(320);
    expect(layout.detail.height).toBeLessThanOrEqual(700 * 0.38 + 1);
    expect(layout.detail.bottom).toBeLessThan(layout.navigation.top);
  }
});

test('browser back returns to the language selected in the office', async ({ page }) => {
  await page.goto('/ar/');
  await page.locator('.experience-invite').click();
  await page.locator('.experience-language').click();
  await page.goBack();
  await expect(page).toHaveURL(/\/index\.html$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.locator('.experience-invite').click();
  await page.locator('.experience-language').click();
  await page.goBack();
  await expect(page).toHaveURL(/\/ar\/index\.html$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
});

test('office navigation remains available if the avatar cannot load', async ({ page }) => {
  await page.route('**/office-assets/avatar/model.glb', (route) => route.abort());
  await page.goto('/experience.html');
  await expect(page.locator('#avatar-note')).toContainText('Avatar unavailable');
  await expect(page.locator('#scene-loading')).toBeHidden({ timeout: 45000 });
  await page.getByRole('button', { name: /the person/i }).click();
  await expect(page.getByRole('heading', { name: 'The human behind the work.' })).toBeVisible();
});

test('destination details include portfolio context and source links', async ({ page }) => {
  await page.goto('/experience.html');
  await page.locator('[data-destination="career"]').click();
  await expect(page.locator('#detail-list li')).toHaveCount(7);
  await expect(page.locator('#detail-list')).toContainText('Kuwait Finance House');
  await page.locator('#detail').evaluate((detail) => { detail.scrollTop = detail.scrollHeight; });
  await page.locator('[data-destination="work"]').click();
  await expect(page.locator('#detail-list li')).toHaveCount(3);
  await expect(page.getByRole('link', { name: /Read the enterprise AI article/ })).toHaveAttribute('href', /linkedin\.com\/pulse/);
  expect(await page.locator('#detail').evaluate((detail) => detail.scrollTop)).toBe(0);
  await page.locator('[data-destination="education"]').click();
  await expect(page.locator('#detail-list')).toContainText('Mansoura University');
});

test('the loaded avatar can be selected in the scene', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/experience.html');
  await expect(page.locator('#scene-loading')).toBeHidden({ timeout: 45000 });
  await expect(page.locator('#avatar-note')).toBeHidden();
  const hit = await page.evaluate(() => {
    const original = THREE.Raycaster.prototype.intersectObjects;
    let found = false;
    let point = null;
    THREE.Raycaster.prototype.intersectObjects = function(...args) {
      const result = original.apply(this, args);
      let node = result[0] && result[0].object;
      while (node && node.name !== 'AvatarRoot') node = node.parent;
      if (node) found = true;
      return result;
    };
    const scene = document.getElementById('scene');
    for (let y = 350; y < 680 && !found; y += 12) {
      for (let x = 620; x < 1000 && !found; x += 12) {
        scene.dispatchEvent(new PointerEvent('pointermove', { clientX: x, clientY: y, pointerType: 'mouse' }));
        if (found) point = { x, y };
      }
    }
    THREE.Raycaster.prototype.intersectObjects = original;
    return point;
  });
  expect(hit).not.toBeNull();
  await page.mouse.click(hit.x, hit.y);
  await expect(page.getByRole('heading', { name: 'The human behind the work.' })).toBeVisible();
});

test('office content remains available when WebGL is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      return type.includes('webgl') ? null : original.call(this, type, ...args);
    };
  });
  await page.goto('/experience.html');
  await expect(page.locator('#scene-status')).toContainText('3D view unavailable');
  await expect(page.locator('#scene-loading')).toBeHidden();
  await page.getByRole('button', { name: /education/i }).click();
  await expect(page.getByRole('heading', { name: 'Always learning.' })).toBeVisible();
});

test('office navigation fits a narrow screen with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/experience.html');
  expect(await page.locator('html').evaluate((element) => element.scrollWidth)).toBe(320);
  await page.getByRole('button', { name: /skills/i }).click();
  await expect(page.getByRole('heading', { name: 'Connecting the dots.' })).toBeVisible();
  await page.getByRole('button', { name: 'Back to office', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Step inside my world.' })).toBeVisible();
  await page.getByRole('button', { name: /the person/i }).click();
  await page.locator('#detail').evaluate((detail) => { detail.scrollTop = detail.scrollHeight; });
  await page.getByRole('button', { name: 'Back to office', exact: true }).click();
  await expect(page.locator('#detail')).toBeHidden();
});

test('mobile scenes retain their proportions and leave room for every detail card', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/experience.html');
  await expect(page.locator('#scene-loading')).toBeHidden({ timeout: 45000 });
  test.skip(!(await page.locator('#scene').isVisible()), 'WebGL is unavailable in this browser environment');

  for (const [width, height] of [[320, 700], [390, 844], [430, 932]]) {
    await page.setViewportSize({ width, height });
    for (const key of ['about', 'career', 'education', 'skills', 'work']) {
      await page.locator(`[data-destination="${key}"]`).click();
      await expect.poll(() => page.evaluate(() => {
        const scene = document.querySelector('#scene').getBoundingClientRect();
        const header = document.querySelector('.topbar').getBoundingClientRect();
        return Math.abs(scene.top - header.bottom);
      })).toBeLessThan(1);
      const layout = await page.evaluate(() => {
        const scene = document.querySelector('#scene');
        const sceneRect = scene.getBoundingClientRect();
        const detail = document.querySelector('#detail').getBoundingClientRect();
        const navigation = document.querySelector('#explore').getBoundingClientRect();
        return {
          sceneWidth: sceneRect.width, sceneHeight: sceneRect.height,
          bufferRatio: scene.width / scene.height, sceneTop: sceneRect.top,
          detailTop: detail.top, detailHeight: detail.height, detailBottom: detail.bottom,
          navigationTop: navigation.top, scrollWidth: document.documentElement.scrollWidth
        };
      });
      expect(layout.scrollWidth).toBe(width);
      expect(layout.sceneWidth / layout.sceneHeight).toBeCloseTo(layout.bufferRatio, 2);
      expect(layout.sceneWidth / layout.sceneHeight).toBeGreaterThanOrEqual(0.9);
      expect(layout.sceneWidth / layout.sceneHeight).toBeLessThanOrEqual(1.1);
      expect(layout.detailHeight).toBeLessThanOrEqual(height * 0.38 + 1);
      expect(layout.detailTop - layout.sceneTop).toBeGreaterThan(layout.sceneHeight * 0.45);
      expect(layout.detailBottom).toBeLessThan(layout.navigationTop);
      await page.locator('#detail').evaluate((detail) => { detail.scrollTop = detail.scrollHeight; });
      await expect(page.locator('#detail-link')).toBeVisible();
      await expect(page.getByRole('button', { name: 'Back to office', exact: true })).toBeVisible();
    }
    await page.getByRole('button', { name: 'Back to office', exact: true }).click();
    await expect(page.locator('#detail')).toBeHidden();
    await expect(page.locator('.scene-wrap')).not.toHaveClass(/is-focused/);
  }

  await page.setViewportSize({ width: 1280, height: 800 });
  await expect.poll(() => page.locator('#scene').evaluate((scene) => {
    const bounds = scene.getBoundingClientRect();
    return Math.max(
      Math.abs(bounds.width - innerWidth),
      Math.abs(bounds.height - (innerHeight - document.querySelector('.topbar').getBoundingClientRect().height)),
      Math.abs(scene.width / scene.height - bounds.width / bounds.height) * 100
    );
  })).toBeLessThan(1);
});

test('detailed office materials and furniture load without errors', async ({ page }) => {
  const failures = [];
  page.on('requestfailed', (request) => failures.push(request.url()));
  await page.goto('/experience.html');
  await expect.poll(async () => page.evaluate(() => performance.getEntriesByType('resource')
    .filter((entry) => entry.name.includes('/office-assets/') && entry.responseEnd > 0).length)).toBeGreaterThanOrEqual(18);
  const resources = await page.evaluate(() => performance.getEntriesByType('resource').map((entry) => entry.name));
  expect(resources.some((url) => url.includes('/office-assets/potted_plant_02/model.gltf'))).toBe(true);
  expect(resources.some((url) => url.includes('/office-assets/window-view.jpg'))).toBe(true);
  expect(resources.some((url) => url.includes('/office-assets/office-chair/model.glb'))).toBe(true);
  expect(resources.some((url) => url.includes('/office-assets/modern_coffee_table_01/model.gltf'))).toBe(true);
  expect(resources.some((url) => url.includes('/office-assets/rug.jpg'))).toBe(true);
  expect(failures).toEqual([]);
  await expect(page.locator('#scene-status')).toContainText('3D OFFICE');
});

test('office navigation remains available if a furniture model fails', async ({ page }) => {
  await page.route('**/office-assets/Sofa_01/model.gltf', (route) => route.abort());
  await page.goto('/experience.html');
  await expect(page.locator('#scene-status')).toContainText('Some furniture could not load');
  await page.getByRole('button', { name: /career/i }).click();
  await expect(page.getByRole('heading', { name: 'A career in motion.' })).toBeVisible();
});

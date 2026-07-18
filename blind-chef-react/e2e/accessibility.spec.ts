import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
});

test.describe('Dark mode', () => {
  test('dark mode toggle adds "dark" class to <html>', async ({ page }) => {
    await page.goto('/');
    const toggleBtn = page.getByRole('button', { name: /dark mode|light mode/i });
    const htmlEl = page.locator('html');

    const startsDark = await htmlEl.evaluate((el) => el.classList.contains('dark'));
    await toggleBtn.click();
    const endsDark = await htmlEl.evaluate((el) => el.classList.contains('dark'));
    expect(endsDark).toBe(!startsDark);
  });

  test('dark mode preference persists after navigation', async ({ page }) => {
    await page.goto('/');
    const toggleBtn = page.getByRole('button', { name: /dark mode|light mode/i });
    const htmlEl = page.locator('html');

    const startsDark = await htmlEl.evaluate((el) => el.classList.contains('dark'));
    await toggleBtn.click();
    const afterToggle = await htmlEl.evaluate((el) => el.classList.contains('dark'));
    expect(afterToggle).toBe(!startsDark);

    await page.goto('/recipes');
    const afterNav = await htmlEl.evaluate((el) => el.classList.contains('dark'));
    expect(afterNav).toBe(!startsDark);
  });
});

test.describe('Accessibility settings panel', () => {
  test('"Aa" button opens the panel with aria-expanded', async ({ page }) => {
    await page.goto('/');
    const aaBtn = page.getByRole('button', { name: /accessibility settings/i });
    await expect(aaBtn).toHaveAttribute('aria-expanded', 'false');
    await aaBtn.click();
    await expect(aaBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#a11y-panel')).toBeVisible();
  });

  test('pressing "Aa" again closes the panel', async ({ page }) => {
    await page.goto('/');
    const aaBtn = page.getByRole('button', { name: /accessibility settings/i });
    await aaBtn.click();
    await expect(page.locator('#a11y-panel')).toBeVisible();
    await aaBtn.click();
    await expect(page.locator('#a11y-panel')).not.toBeVisible();
  });

  test('large font button adds "text-size-large" to <html>', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /accessibility settings/i }).click();
    await page.getByRole('button', { name: /^A\+$/ }).click();
    const hasClass = await page.locator('html').evaluate((el) =>
      el.classList.contains('text-size-large')
    );
    expect(hasClass).toBe(true);
  });

  test('extra-large font button adds "text-size-xl" to <html>', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /accessibility settings/i }).click();
    await page.getByRole('button', { name: /^A\+\+$/ }).click();
    const hasClass = await page.locator('html').evaluate((el) =>
      el.classList.contains('text-size-xl')
    );
    expect(hasClass).toBe(true);
  });

  test('normal font button removes size classes from <html>', async ({ page }) => {
    await page.goto('/');
    await page.addInitScript(() => {
      localStorage.setItem('fontSize', 'xl');
    });
    await page.reload();
    await page.getByRole('button', { name: /accessibility settings/i }).click();
    await page.getByRole('button', { name: /^A$/ }).click();
    const htmlEl = page.locator('html');
    const hasLarge = await htmlEl.evaluate((el) => el.classList.contains('text-size-large'));
    const hasXl    = await htmlEl.evaluate((el) => el.classList.contains('text-size-xl'));
    expect(hasLarge).toBe(false);
    expect(hasXl).toBe(false);
  });

  test('high contrast toggle adds "high-contrast" to <html>', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /accessibility settings/i }).click();
    const hcToggle = page.getByRole('switch', { name: /high contrast/i });
    await hcToggle.click();
    const hasClass = await page.locator('html').evaluate((el) =>
      el.classList.contains('high-contrast')
    );
    expect(hasClass).toBe(true);
  });

  test('reduce motion toggle adds "reduce-motion" to <html>', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /accessibility settings/i }).click();
    const rmToggle = page.getByRole('switch', { name: /reduce motion/i });
    await rmToggle.click();
    const hasClass = await page.locator('html').evaluate((el) =>
      el.classList.contains('reduce-motion')
    );
    expect(hasClass).toBe(true);
  });

  test('a11y settings persist to localStorage', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /accessibility settings/i }).click();
    await page.getByRole('button', { name: /^A\+$/ }).click();

    const stored = await page.evaluate(() => localStorage.getItem('fontSize'));
    expect(stored).toBe('large');
  });
});

test.describe('Keyboard navigation', () => {
  test('skip link is the first focusable element', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    const focused = await page.evaluate(() => document.activeElement?.getAttribute('href'));
    expect(focused).toBe('#main-content');
  });

  test('nav links are reachable via Tab', async ({ page }) => {
    await page.goto('/');
    // Tab past skip link, then through nav links
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('Tab');
    }
    const focusedText = await page.evaluate(
      () => (document.activeElement as HTMLElement)?.textContent?.trim()
    );
    // One of the nav link labels should be focused
    expect(['Home', 'Recipes', 'Shopping List', 'About']).toContain(focusedText);
  });

  test('recipe card "View Recipe" link is keyboard activatable', async ({ page }) => {
    await page.goto('/recipes');
    // Focus the first "View Recipe" link
    await page.locator('.group a[href^="/recipe/"]').first().focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/recipe\//);
  });
});

import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
});

test.describe('Navigation', () => {
  test('home page loads with hero heading', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /cooking made accessible/i })).toBeVisible();
  });

  test('nav link to Recipes navigates correctly', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Recipes' }).click();
    await expect(page).toHaveURL('/recipes');
    await expect(page.getByRole('heading', { name: /all recipes/i })).toBeVisible();
  });

  test('nav link to Shopping List navigates correctly', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Shopping List' }).click();
    await expect(page).toHaveURL('/shopping-list');
  });

  test('nav link to About navigates correctly', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL('/about');
    await expect(page.getByRole('heading', { name: /about/i })).toBeVisible();
  });

  test('active nav link has aria-current="page"', async ({ page }) => {
    await page.goto('/recipes');
    const recipesLink = page.getByRole('link', { name: 'Recipes' });
    await expect(recipesLink).toHaveAttribute('aria-current', 'page');
  });

  test('non-active nav links do not have aria-current', async ({ page }) => {
    await page.goto('/recipes');
    const homeLink = page.getByRole('link', { name: 'Home' });
    await expect(homeLink).not.toHaveAttribute('aria-current', 'page');
  });

  test('skip link is present and targets main-content', async ({ page }) => {
    await page.goto('/');
    const skipLink = page.getByRole('link', { name: /skip to main content/i });
    await expect(skipLink).toBeAttached();
    await expect(skipLink).toHaveAttribute('href', '#main-content');
  });

  test('unknown route shows 404 page', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');
    await expect(page.getByRole('heading', { name: /404|not found/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /home/i })).toBeVisible();
  });

  test('site header renders brand name', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('banner')).toBeVisible();
    await expect(page.getByRole('heading', { name: /the blind chef/i })).toBeVisible();
  });

  test('footer renders and links to developer site', async ({ page }) => {
    await page.goto('/');
    const footer = page.getByRole('contentinfo');
    await expect(footer).toBeVisible();
    const devLink = footer.getByRole('link', { name: /allie/i });
    await expect(devLink).toHaveAttribute('href', 'https://allie.me');
  });
});

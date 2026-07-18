import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
});

test.describe('Recipe list and search', () => {
  test('all recipes page shows recipe cards', async ({ page }) => {
    await page.goto('/recipes');
    const cards = page.getByRole('article');
    await expect(cards).toHaveCount(30);
  });

  test('search filters recipes by title', async ({ page }) => {
    await page.goto('/recipes');
    await page.getByRole('searchbox').fill('pancakes');
    const cards = page.getByRole('article');
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toContainText(/pancakes/i);
  });

  test('search with no match shows empty state message', async ({ page }) => {
    await page.goto('/recipes');
    await page.getByRole('searchbox').fill('zzznomatch');
    await expect(page.getByRole('status')).toContainText(/no recipes match/i);
  });

  test('category filter narrows the list', async ({ page }) => {
    await page.goto('/recipes');
    await page.getByRole('combobox', { name: /category/i }).selectOption('Breakfast');
    const cards = page.getByRole('article');
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
    expect(count).toBeLessThan(30);
  });

  test('difficulty filter narrows the list', async ({ page }) => {
    await page.goto('/recipes');
    await page.getByRole('combobox', { name: /difficulty/i }).selectOption('Easy');
    const cards = page.getByRole('article');
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
    expect(count).toBeLessThan(30);
  });

  test('tag pill filter toggles aria-pressed and filters list', async ({ page }) => {
    await page.goto('/recipes');
    const veganPill = page.getByRole('button', { name: 'Vegan' });
    await expect(veganPill).toHaveAttribute('aria-pressed', 'false');
    await veganPill.click();
    await expect(veganPill).toHaveAttribute('aria-pressed', 'true');
    const cards = page.getByRole('article');
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
    expect(count).toBeLessThan(30);
  });

  test('sr-only live region announces result count', async ({ page }) => {
    await page.goto('/recipes');
    await page.getByRole('searchbox').fill('pancakes');
    const liveRegion = page.locator('[aria-live="polite"][aria-atomic="true"]');
    await expect(liveRegion).toContainText(/1 recipe found/i);
  });
});

test.describe('Recipe detail', () => {
  test('clicking a recipe card navigates to the detail page', async ({ page }) => {
    await page.goto('/recipes');
    const firstCard = page.getByRole('article').first();
    await firstCard.getByRole('link', { name: /view recipe/i }).click();
    await expect(page).toHaveURL(/\/recipe\//);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('recipe detail shows ingredients and steps sections', async ({ page }) => {
    await page.goto('/recipe/pancakes');
    await expect(page.getByRole('heading', { name: /ingredients/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /instructions/i })).toBeVisible();
  });

  test('jump links are present on recipe detail', async ({ page }) => {
    await page.goto('/recipe/pancakes');
    await expect(page.getByRole('link', { name: /jump to ingredients/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /jump to steps/i })).toBeVisible();
  });

  test('servings scaler changes the input value', async ({ page }) => {
    await page.goto('/recipe/pancakes');
    const input = page.getByLabel(/adjust servings/i);
    await input.fill('6');
    await expect(input).toHaveValue('6');
  });

  test('ingredient checkbox can be checked', async ({ page }) => {
    await page.goto('/recipe/pancakes');
    const firstCheckbox = page.locator('#ingredients input[type="checkbox"]').first();
    await expect(firstCheckbox).not.toBeChecked();
    await firstCheckbox.click();
    await expect(firstCheckbox).toBeChecked();
  });

  test('step checkbox can be checked', async ({ page }) => {
    await page.goto('/recipe/pancakes');
    const firstStep = page.locator('#steps input[type="checkbox"]').first();
    await firstStep.click();
    await expect(firstStep).toBeChecked();
  });

  test('favorite button toggles aria-pressed', async ({ page }) => {
    await page.goto('/recipe/pancakes');
    const favBtn = page.getByRole('button', { name: /save pancakes/i });
    await expect(favBtn).toHaveAttribute('aria-pressed', 'false');
    await favBtn.click();
    await expect(favBtn).toHaveAttribute('aria-pressed', 'true');
  });

  test('related recipes section is visible', async ({ page }) => {
    await page.goto('/recipe/pancakes');
    await expect(page.getByRole('heading', { name: /you might also like/i })).toBeVisible();
  });

  test('back to all recipes link navigates to /recipes', async ({ page }) => {
    await page.goto('/recipe/pancakes');
    await page.getByRole('link', { name: /back to all recipes/i }).click();
    await expect(page).toHaveURL('/recipes');
  });

  test('unknown recipe id shows not-found message', async ({ page }) => {
    await page.goto('/recipe/not-a-real-recipe');
    await expect(page.getByRole('alert')).toContainText(/recipe not found/i);
  });
});

test.describe('Favorites', () => {
  test('favorited recipe appears in saved filter on recipes page', async ({ page }) => {
    await page.goto('/recipe/pancakes');
    await page.getByRole('button', { name: /save pancakes/i }).click();

    await page.goto('/recipes');
    await page.getByRole('button', { name: /saved/i }).click();
    const cards = page.getByRole('article');
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toContainText(/pancakes/i);
  });
});

test.describe('Recently Viewed', () => {
  test('recently viewed section appears on home page after visiting a recipe', async ({ page }) => {
    await page.goto('/recipe/pancakes');
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /recently viewed/i })).toBeVisible();
  });
});

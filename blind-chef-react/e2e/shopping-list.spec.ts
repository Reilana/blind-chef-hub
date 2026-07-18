import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
});

test.describe('Shopping list page', () => {
  test('empty state is shown when list has no items', async ({ page }) => {
    await page.goto('/shopping-list');
    await expect(page.getByText(/your shopping list is empty/i)).toBeVisible();
    await expect(page.getByRole('link', { name: /browse recipes/i })).toBeVisible();
  });

  test('adding ingredients from recipe detail populates the shopping list', async ({ page }) => {
    await page.goto('/recipe/pancakes');
    await page.getByRole('button', { name: /add to shopping list/i }).click();
    await expect(page.getByText(/added to shopping list/i)).toBeVisible();

    await page.goto('/shopping-list');
    await expect(page.getByText(/pancakes/i)).toBeVisible();
    await expect(page.getByRole('listitem').first()).toBeVisible();
  });

  test('multiple recipes accumulate on the shopping list', async ({ page }) => {
    await page.goto('/recipe/pancakes');
    await page.getByRole('button', { name: /add to shopping list/i }).click();

    await page.goto('/recipe/guacamole');
    await page.getByRole('button', { name: /add to shopping list/i }).click();

    await page.goto('/shopping-list');
    await expect(page.getByText(/pancakes/i)).toBeVisible();
    await expect(page.getByText(/guacamole/i)).toBeVisible();
  });

  test('checkbox on shopping list item can be toggled', async ({ page }) => {
    await page.goto('/recipe/pancakes');
    await page.getByRole('button', { name: /add to shopping list/i }).click();

    await page.goto('/shopping-list');
    const firstCheckbox = page.getByRole('checkbox').first();
    await expect(firstCheckbox).not.toBeChecked();
    await firstCheckbox.click();
    await expect(firstCheckbox).toBeChecked();
  });

  test('remove recipe button removes its items from the list', async ({ page }) => {
    // Add two recipes
    await page.goto('/recipe/pancakes');
    await page.getByRole('button', { name: /add to shopping list/i }).click();
    await page.goto('/recipe/guacamole');
    await page.getByRole('button', { name: /add to shopping list/i }).click();

    await page.goto('/shopping-list');
    await expect(page.getByText(/pancakes/i)).toBeVisible();

    // Remove pancakes group
    const removeBtn = page.getByRole('button', { name: /remove pancakes/i });
    await removeBtn.click();
    await expect(page.getByText(/pancakes/i)).not.toBeVisible();
    await expect(page.getByText(/guacamole/i)).toBeVisible();
  });

  test('"Clear all" empties the list and shows empty state', async ({ page }) => {
    await page.goto('/recipe/pancakes');
    await page.getByRole('button', { name: /add to shopping list/i }).click();

    await page.goto('/shopping-list');
    await expect(page.getByText(/pancakes/i)).toBeVisible();

    await page.getByRole('button', { name: /clear all/i }).click();
    await expect(page.getByText(/your shopping list is empty/i)).toBeVisible();
  });

  test('copy to clipboard button is present when list has items', async ({ page }) => {
    await page.goto('/recipe/pancakes');
    await page.getByRole('button', { name: /add to shopping list/i }).click();

    await page.goto('/shopping-list');
    await expect(page.getByRole('button', { name: /copy to clipboard/i })).toBeVisible();
  });

  test('re-adding same recipe replaces its items (no duplicates)', async ({ page }) => {
    await page.goto('/recipe/pancakes');
    await page.getByRole('button', { name: /add to shopping list/i }).click();

    // Change servings and add again
    const input = page.getByLabel(/adjust servings/i);
    await input.fill('4');
    await page.getByRole('button', { name: /update shopping list/i }).click();

    await page.goto('/shopping-list');
    // Should only have one "Pancakes" group header
    const groupHeaders = page.getByText(/pancakes/i);
    const count = await groupHeaders.count();
    // There will be exactly 1 occurrence of "Pancakes" as a group heading
    // (ingredients won't say "pancakes")
    expect(count).toBe(1);
  });

  test('shopping list persists across page reloads', async ({ page }) => {
    await page.goto('/recipe/pancakes');
    await page.getByRole('button', { name: /add to shopping list/i }).click();

    await page.goto('/shopping-list');
    await expect(page.getByText(/pancakes/i)).toBeVisible();

    await page.reload();
    await expect(page.getByText(/pancakes/i)).toBeVisible();
  });
});

test.describe('Shopping list badge on nav', () => {
  test('shopping list link is visible in main navigation', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'Shopping List' })).toBeVisible();
  });
});

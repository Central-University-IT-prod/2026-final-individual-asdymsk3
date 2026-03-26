import { test, expect } from '@playwright/test';

test.describe('Game Setup', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display setup page with three player inputs', async ({ page }) => {
    await expect(page.locator('h2')).toContainText('Quiz Game');

    const inputs = page.locator('input[type="text"]');
    await expect(inputs).toHaveCount(3);
  });

  test('should validate empty player names', async ({ page }) => {
    const startButton = page.getByRole('button', { name: /start game/i });
    await startButton.click();

    await expect(page.locator('input[type="text"]').first()).toBeFocused();
  });

  test('should start game with valid player names', async ({ page }) => {
    await page.locator('input[type="text"]').nth(0).fill('Alice');
    await page.locator('input[type="text"]').nth(1).fill('Bob');
    await page.locator('input[type="text"]').nth(2).fill('Charlie');

    await page.getByRole('button', { name: /start game/i }).click();

    await expect(page).toHaveURL(/.*round/);
    await expect(page.locator('text=Alice')).toBeVisible();
    await expect(page.locator('text=Bob')).toBeVisible();
    await expect(page.locator('text=Charlie')).toBeVisible();
  });

  test('should show assigned keys for each player', async ({ page }) => {
    await page.locator('input[type="text"]').nth(0).fill('Player1');
    await page.locator('input[type="text"]').nth(1).fill('Player2');
    await page.locator('input[type="text"]').nth(2).fill('Player3');

    await expect(page.locator('kbd')).toHaveCount(3);
  });
});

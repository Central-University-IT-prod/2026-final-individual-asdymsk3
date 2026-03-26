import { test, expect } from '@playwright/test';

test.describe('State Persistence', () => {
  test('should restore game state after page refresh', async ({ page }) => {
    await page.goto('/');

    await page.locator('input[type="text"]').nth(0).fill('Alice');
    await page.locator('input[type="text"]').nth(1).fill('Bob');
    await page.locator('input[type="text"]').nth(2).fill('Charlie');
    await page.getByRole('button', { name: /start game/i }).click();

    await page.waitForTimeout(500);

    const firstQuestion = page.locator('[class*="cursor-pointer"]').first();
    await firstQuestion.click();

    await page.waitForTimeout(500);

    await page.reload();
    await page.waitForTimeout(500);

    await expect(page.locator('text=Alice')).toBeVisible();
    await expect(page.locator('text=Bob')).toBeVisible();
    await expect(page.locator('text=Charlie')).toBeVisible();
  });

  test('should preserve player scores after refresh', async ({ page }) => {
    await page.goto('/');

    await page.locator('input[type="text"]').nth(0).fill('Player1');
    await page.locator('input[type="text"]').nth(1).fill('Player2');
    await page.locator('input[type="text"]').nth(2).fill('Player3');
    await page.getByRole('button', { name: /start game/i }).click();

    const devModeToggle = page.locator('button').filter({ hasText: /dev/i });
    await devModeToggle.click();

    await page.locator('input[type="number"]').first().fill('500');
    await page.getByRole('button', { name: /update/i }).first().click();

    await page.waitForTimeout(500);
    await page.reload();
    await page.waitForTimeout(500);

    await expect(page.locator('text=500')).toBeVisible();
  });
});

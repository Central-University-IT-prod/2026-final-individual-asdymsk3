import { test, expect } from '@playwright/test';

test.describe('Special Questions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('input[type="text"]').nth(0).fill('Alice');
    await page.locator('input[type="text"]').nth(1).fill('Bob');
    await page.locator('input[type="text"]').nth(2).fill('Charlie');
    await page.getByRole('button', { name: /start game/i }).click();

    const devModeToggle = page.locator('button').filter({ hasText: /dev/i });
    await devModeToggle.click();
  });

  test('should handle Cat in the Bag question', async ({ page }) => {
    const catQuestion = page.locator('[class*="from-orange"]').first();
    await catQuestion.click();

    await expect(page.locator('text=/Cat in the Bag/i')).toBeVisible();

    const playerCard = page.locator('text=Bob').locator('..').locator('..');
    await playerCard.click();

    await page.waitForTimeout(500);

    const betInput = page.locator('input[type="number"]');
    await expect(betInput).toBeVisible();
    await betInput.fill('100');
    await page.getByRole('button', { name: /bet/i }).click();

    await page.waitForTimeout(500);

    const correctAnswer = await page.locator('text=/Correct answer:/').textContent();
    const answer = correctAnswer?.replace('Correct answer: ', '').trim() || '';

    await page.locator('input[type="text"]').fill(answer);
    await page.getByRole('button', { name: /submit/i }).click();

    await page.waitForTimeout(500);
    await expect(page).toHaveURL(/.*round/);
  });

  test('should handle Auction question', async ({ page }) => {
    const auctionQuestion = page.locator('[class*="from-purple"]').first();
    await auctionQuestion.click();

    await expect(page.locator('text=/Auction/i')).toBeVisible();

    const betInputs = page.locator('input[type="number"]');
    const count = await betInputs.count();

    for (let i = 0; i < count; i++) {
      await betInputs.nth(i).fill(String((i + 1) * 100));
      await page.locator('button').filter({ hasText: /bid/i }).nth(i).click();
      await page.waitForTimeout(300);
    }

    await page.getByRole('button', { name: /finalize/i }).click();
    await page.waitForTimeout(500);

    const correctAnswer = await page.locator('text=/Correct answer:/').textContent();
    const answer = correctAnswer?.replace('Correct answer: ', '').trim() || '';

    await page.locator('input[type="text"]').fill(answer);
    await page.getByRole('button', { name: /submit/i }).click();

    await page.waitForTimeout(500);
    await expect(page).toHaveURL(/.*round/);
  });
});

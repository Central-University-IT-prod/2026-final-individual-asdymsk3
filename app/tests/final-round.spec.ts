import { test, expect } from '@playwright/test';

test.describe('Final Round', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');

    await page.locator('input[type="text"]').nth(0).fill('Alice');
    await page.locator('input[type="text"]').nth(1).fill('Bob');
    await page.locator('input[type="text"]').nth(2).fill('Charlie');
    await page.getByRole('button', { name: /start game/i }).click();

    const devModeToggle = page.locator('button').filter({ hasText: /dev/i });
    await devModeToggle.click();

    await page.locator('input[type="number"]').first().fill('100');
    await page.getByRole('button', { name: /update/i }).first().click();

    await page.getByRole('button', { name: /next round/i }).click();
    await page.waitForTimeout(500);
    await page.getByRole('button', { name: /next round/i }).click();
  });

  test('should start final round for players with positive score', async ({ page }) => {
    await expect(page.locator('text=/Final Round/i')).toBeVisible();
    await expect(page.locator('text=/Topic:/i')).toBeVisible();
  });

  test('should allow players to place bets', async ({ page }) => {
    const betInput = page.locator('input[type="number"]').first();
    await betInput.fill('50');
    await page.getByRole('button', { name: /place bet/i }).first().click();

    await page.waitForTimeout(500);
    await expect(page.locator('text=/Bet: 50/i')).toBeVisible();
  });

  test('should validate bet is within score range', async ({ page }) => {
    const betInput = page.locator('input[type="number"]').first();
    const maxBet = await betInput.getAttribute('max');

    expect(maxBet).toBeTruthy();
  });

  test('should show question after all bets placed', async ({ page }) => {
    const betInputs = page.locator('input[type="number"]');
    const count = await betInputs.count();

    for (let i = 0; i < count; i++) {
      await betInputs.nth(i).fill('10');
      await page.getByRole('button', { name: /place bet/i }).nth(i).click();
      await page.waitForTimeout(300);
    }

    await page.waitForTimeout(500);

    const questionText = page.locator('[class*="text-3xl"]');
    await expect(questionText).toBeVisible();
  });

  test('should allow players to answer sequentially', async ({ page }) => {
    const betInputs = page.locator('input[type="number"]');
    const count = await betInputs.count();

    for (let i = 0; i < count; i++) {
      await betInputs.nth(i).fill('10');
      await page.getByRole('button', { name: /place bet/i }).nth(i).click();
      await page.waitForTimeout(300);
    }

    await page.waitForTimeout(500);

    const answerButton = page.getByRole('button', { name: /ready to answer/i }).first();
    await answerButton.click();

    await page.waitForTimeout(500);

    const answerInput = page.locator('input[type="text"]');
    await expect(answerInput).toBeVisible();
  });

  test('should show results after final round', async ({ page }) => {
    const betInputs = page.locator('input[type="number"]');
    const count = await betInputs.count();

    for (let i = 0; i < count; i++) {
      await betInputs.nth(i).fill('10');
      await page.getByRole('button', { name: /place bet/i }).nth(i).click();
      await page.waitForTimeout(300);
    }

    await page.waitForTimeout(500);

    for (let i = 0; i < count; i++) {
      const answerButton = page.getByRole('button', { name: /ready to answer/i }).first();
      await answerButton.click();
      await page.waitForTimeout(300);

      await page.locator('input[type="text"]').fill('test answer');
      await page.getByRole('button', { name: /submit/i }).click();
      await page.waitForTimeout(500);
    }

    await page.getByRole('button', { name: /show results/i }).click();
    await page.waitForTimeout(500);

    await expect(page.locator('text=/Game Over/i')).toBeVisible();
  });
});

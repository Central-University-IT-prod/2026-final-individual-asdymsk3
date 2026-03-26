import { test, expect } from '@playwright/test';

test.describe('Game Board', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('input[type="text"]').nth(0).fill('Alice');
    await page.locator('input[type="text"]').nth(1).fill('Bob');
    await page.locator('input[type="text"]').nth(2).fill('Charlie');
    await page.getByRole('button', { name: /start game/i }).click();
  });

  test('should display game board with topics and questions', async ({ page }) => {
    await expect(page.locator('text=Round 1')).toBeVisible();

    const questionCells = page.locator('[class*="cursor-pointer"]');
    const count = await questionCells.count();
    expect(count).toBeGreaterThan(20);
  });

  test('should show player scores', async ({ page }) => {
    await expect(page.locator('text=Alice')).toBeVisible();
    await expect(page.locator('text=Bob')).toBeVisible();
    await expect(page.locator('text=Charlie')).toBeVisible();
  });

  test('should highlight active player', async ({ page }) => {
    const firstPlayerCard = page.locator('text=Alice').locator('..');
    await expect(firstPlayerCard).toHaveClass(/ring-2/);
  });

  test('should select question and navigate to question page', async ({ page }) => {
    const firstQuestion = page.locator('[class*="cursor-pointer"]').first();
    await firstQuestion.click();

    await expect(page.locator('input[type="text"]')).toBeVisible();
  });

  test('should mark played questions', async ({ page }) => {
    const firstQuestion = page.locator('[class*="cursor-pointer"]').first();
    const questionValue = await firstQuestion.textContent();

    await firstQuestion.click();
    await page.keyboard.press('a');
    await page.locator('input[type="text"]').fill('wrong answer');
    await page.getByRole('button', { name: /submit/i }).click();

    await page.waitForTimeout(500);

    const playedQuestion = page.locator(`text=${questionValue}`).first();
    await expect(playedQuestion).toHaveClass(/cursor-not-allowed/);
  });
});

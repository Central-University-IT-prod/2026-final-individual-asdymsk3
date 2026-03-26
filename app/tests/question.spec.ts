import { test, expect } from '@playwright/test';

test.describe('Question Answering', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('input[type="text"]').nth(0).fill('Alice');
    await page.locator('input[type="text"]').nth(1).fill('Bob');
    await page.locator('input[type="text"]').nth(2).fill('Charlie');
    await page.getByRole('button', { name: /start game/i }).click();

    const firstQuestion = page.locator('[class*="cursor-pointer"]').first();
    await firstQuestion.click();
  });

  test('should display question text', async ({ page }) => {
    const questionText = page.locator('[class*="text-3xl"]');
    await expect(questionText).toBeVisible();
  });

  test('should show timer', async ({ page }) => {
    const timer = page.locator('text=/⏱️/');
    await expect(timer).toBeVisible();
  });

  test('should allow player to buzz in with keyboard', async ({ page }) => {
    await page.keyboard.press('a');

    await expect(page.locator('text=Alice')).toBeVisible();
    const answerInput = page.locator('input[type="text"]');
    await expect(answerInput).toBeVisible();
  });

  test('should handle correct answer', async ({ page }) => {
    await page.keyboard.press('a');

    const devModeToggle = page.locator('button').filter({ hasText: /dev/i });
    await devModeToggle.click();

    const correctAnswer = await page.locator('text=/Correct answer:/').textContent();
    const answer = correctAnswer?.replace('Correct answer: ', '').trim() || '';

    await page.locator('input[type="text"]').fill(answer);
    await page.getByRole('button', { name: /submit/i }).click();

    await page.waitForTimeout(500);
    await expect(page).toHaveURL(/.*round/);
  });

  test('should handle incorrect answer', async ({ page }) => {
    await page.keyboard.press('a');
    await page.locator('input[type="text"]').fill('wrong answer');
    await page.getByRole('button', { name: /submit/i }).click();

    await page.waitForTimeout(500);

    const answerInput = page.locator('input[type="text"]');
    await expect(answerInput).toBeHidden();
  });

  test('should allow other players to answer after wrong answer', async ({ page }) => {
    await page.keyboard.press('a');
    await page.locator('input[type="text"]').fill('wrong');
    await page.getByRole('button', { name: /submit/i }).click();

    await page.waitForTimeout(500);
    await page.keyboard.press('l');

    const answerInput = page.locator('input[type="text"]');
    await expect(answerInput).toBeVisible();
  });
});

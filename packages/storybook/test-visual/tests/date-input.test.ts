import { test, expect } from '@playwright/test';
import { VISUAL_DIFF_THRESHOLD } from '../visual.utils';

test.describe('Date Input', () => {
  test('Default', async ({ page }) => {
    await page.goto('/iframe.html?id=componenten-form-elements-date-input--default');
    await page.waitForSelector('.dictu-date-input', { timeout: 5000 });

    await expect(page).toHaveScreenshot('date-input-default.png', {
      maxDiffPixelRatio: VISUAL_DIFF_THRESHOLD,
      animations: 'disabled',
      fullPage: false,
    });
  });

  test('Hover', async ({ page }) => {
    await page.goto('/iframe.html?id=componenten-form-elements-date-input--hover');
    await page.waitForSelector('.dictu-date-input', { timeout: 5000 });

    await expect(page).toHaveScreenshot('date-input-hover.png', {
      maxDiffPixelRatio: VISUAL_DIFF_THRESHOLD,
      animations: 'disabled',
      fullPage: false,
    });
  });

  test('Active', async ({ page }) => {
    await page.goto('/iframe.html?id=componenten-form-elements-date-input--active');
    await page.waitForSelector('.dictu-date-input', { timeout: 5000 });

    await expect(page).toHaveScreenshot('date-input-active.png', {
      maxDiffPixelRatio: VISUAL_DIFF_THRESHOLD,
      animations: 'disabled',
      fullPage: false,
    });
  });

  test('Focus', async ({ page }) => {
    await page.goto('/iframe.html?id=componenten-form-elements-date-input--focus');
    await page.waitForSelector('.dictu-date-input', { timeout: 5000 });

    await expect(page).toHaveScreenshot('date-input-focus.png', {
      maxDiffPixelRatio: VISUAL_DIFF_THRESHOLD,
      animations: 'disabled',
      fullPage: false,
    });
  });

  test('Error', async ({ page }) => {
    await page.goto('/iframe.html?id=componenten-form-elements-date-input--error');
    await page.waitForSelector('.dictu-date-input', { timeout: 5000 });

    await expect(page).toHaveScreenshot('date-input-error.png', {
      maxDiffPixelRatio: VISUAL_DIFF_THRESHOLD,
      animations: 'disabled',
      fullPage: false,
    });
  });
});

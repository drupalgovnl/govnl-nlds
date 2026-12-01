import { test, expect } from '@playwright/test';
import { VISUAL_DIFF_THRESHOLD } from '../visual.utils';

test.describe('File Selector', () => {
  test('Default', async ({ page }) => {
    await page.goto('/iframe.html?id=componenten-form-elements-file-selector--default');
    await page.waitForSelector('.dictu-file-selector', { timeout: 5000 });

    await expect(page).toHaveScreenshot('file-selector-default.png', {
      maxDiffPixelRatio: VISUAL_DIFF_THRESHOLD,
      animations: 'disabled',
      fullPage: false,
    });
  });

  test('Field Error', async ({ page }) => {
    await page.goto('/iframe.html?id=componenten-form-elements-file-selector--field-error');
    await page.waitForSelector('.dictu-file-selector', { timeout: 5000 });

    await expect(page).toHaveScreenshot('file-selector-field-error.png', {
      maxDiffPixelRatio: VISUAL_DIFF_THRESHOLD,
      animations: 'disabled',
      fullPage: false,
    });
  });

  test('Single File', async ({ page }) => {
    await page.goto('/iframe.html?id=componenten-form-elements-file-selector--single-file');
    await page.waitForSelector('.dictu-file-selector', { timeout: 5000 });

    await expect(page).toHaveScreenshot('file-selector-single-file.png', {
      maxDiffPixelRatio: VISUAL_DIFF_THRESHOLD,
      animations: 'disabled',
      fullPage: false,
    });
  });

  test('Multiple Files', async ({ page }) => {
    await page.goto('/iframe.html?id=componenten-form-elements-file-selector--multiple-files');
    await page.waitForSelector('.dictu-file-selector', { timeout: 5000 });

    await expect(page).toHaveScreenshot('file-selector-multiple-files.png', {
      maxDiffPixelRatio: VISUAL_DIFF_THRESHOLD,
      animations: 'disabled',
      fullPage: false,
    });
  });

  test('Loading', async ({ page }) => {
    await page.goto('/iframe.html?id=componenten-form-elements-file-selector--loading');
    await page.waitForSelector('.dictu-file-selector', { timeout: 5000 });

    await expect(page).toHaveScreenshot('file-selector-loading.png', {
      maxDiffPixelRatio: VISUAL_DIFF_THRESHOLD,
      animations: 'disabled',
      fullPage: false,
    });
  });

  test('File Error', async ({ page }) => {
    await page.goto('/iframe.html?id=componenten-form-elements-file-selector--file-error');
    await page.waitForSelector('.dictu-file-selector', { timeout: 5000 });

    await expect(page).toHaveScreenshot('file-selector-file-error.png', {
      maxDiffPixelRatio: VISUAL_DIFF_THRESHOLD,
      animations: 'disabled',
      fullPage: false,
    });
  });
});

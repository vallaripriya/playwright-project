import { test, expect } from '@playwright/test';

test('groq console login page shows login buttons and email entry', async ({ page }) => {
  await page.goto('https://console.groq.com/home');

  // Check for login buttons (Google, Microsoft, Email)
  await expect(page.getByRole('button', { name: /google/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /github/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /email/i })).toBeVisible();

  // Click the Email login button to show email entry
  await page.getByRole('button', { name: /email/i }).click();
  await expect(page.getByLabel(/email/i)).toBeVisible();
});

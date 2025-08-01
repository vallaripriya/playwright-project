import { test, expect } from '@playwright/test';

test('gmail login page allows entering credentials and shows error or success', async ({ page }) => {
  await page.goto('https://www.gmail.com/');

  // Enter email and click Next
  await page.getByLabel(/email|identifier/i).fill('test@example.com');
  await page.getByRole('button', { name: /next/i }).click();

  // Wait for password field and enter password
  await page.waitForSelector('input[type="password"]', { timeout: 10000 });
  await page.getByLabel(/password/i).fill('invalidpassword123');
  await page.getByRole('button', { name: /next/i }).click();

  // Check for error or success
  const error = await page.locator('[aria-live="assertive"]').first();
  if (await error.isVisible()) {
    // Error message is shown
    await expect(error).toBeVisible();
  } else {
    // Check for inbox or some element that indicates success
    await expect(page.locator('a[title="Inbox"], [aria-label="Inbox"]')).toBeVisible({ timeout: 10000 });
  }
});

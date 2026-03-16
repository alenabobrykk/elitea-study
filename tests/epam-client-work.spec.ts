import { test, expect } from '@playwright/test';

test.describe('EPAM - Client Work navigation', () => {
  test('Navigate to EPAM, open Services, click Explore Our Client Work and verify Client Work text', async ({ page }) => {
    // Navigate to EPAM homepage
    await page.goto('https://www.epam.com', { waitUntil: 'domcontentloaded' });

    // Click the "Services" link in the header
    await page.getByRole('link', { name: 'Services' }).click();

    // Click the "Explore Our Client Work" link and wait for navigation
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
      page.getByRole('link', { name: 'Explore Our Client Work' }).click(),
    ]);

    // Verify that the "Client Work" text is visible on the landing page
    await expect(page.getByText('Client Work')).toBeVisible();
  });
});

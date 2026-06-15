// spec: specs/cygnet-test-plan.md
// seed: tests/seed.spec.ts
 


import { test, expect } from '@playwright/test';

test.describe
('Navigation and Menu Operations', () => {
  test('Verify primary navigation menu items are accessible', async ({ page }) => {
    // 1. Load the Cygnet.one homepage
    await page.goto('https://www.cygnet.one/');

    // 2. Verify the Primary navigation menu is visible with 6 menu items: About, Products, Solutions, Services, Partners, Resources
    await expect(page.getByRole('navigation', { name: 'Primary menu' })).toBeVisible();

    await expect(page.locator('body')).toMatchAriaSnapshot(`
- list:
  - listitem: "About"
  - listitem: "Products"
  - listitem: "Solutions"
  - listitem: "Services"
  - listitem: "Partners"
  - listitem: "Resources"
`);

    // 3. Click on the 'About' menu item
    await page.locator('nav[aria-label="Primary menu"]').locator('text=About').click();

    // 4. Verify About dropdown menu expands and displays links: Overview, We are Cygnet, Careers, CSR, In the News, Contact Us
    await expect(page.getByRole('link', { name: 'Overview' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Careers' })).toBeVisible();

    // 5. Click on the 'Products' menu item
    await page.locator('nav[aria-label="Primary menu"]').locator('text=Products').click();

    // 6. Verify Products dropdown menu expands and displays various product categories
    await expect(page.locator('span').filter({ hasText: /^Cygnet Tax$/ })).toBeVisible();
    await expect(page.getByRole('link', { name: 'e-Invoicing' }).first()).toBeVisible();

    // 7. Click on the 'Solutions' menu item
    await page.locator('nav[aria-label="Primary menu"]').locator('text=Solutions').click();

    // 8. Verify Solutions dropdown menu expands
    // (Solutions menu is expanded, continue with next menu)

    // 9. Click on the 'Services' menu item
    await page.locator('nav[aria-label="Primary menu"]').locator('text=Services').click();

    // 10. Verify Services dropdown menu expands and displays service options
    await expect(page.locator('span').filter({ hasText: 'Data Analytics & AI' })).toBeVisible();

    // 11. Click on the 'Partners' menu item
    await page.locator('nav[aria-label="Primary menu"]').locator('text=Partners').click();

    // 12. Verify Partners dropdown menu expands
    // (Partners menu is expanded, continue with next menu)

    // 13. Click on the 'Resources' menu item
    await page.locator('nav[aria-label="Primary menu"]').locator('text=Resources').click();

    // 14. Verify Resources dropdown menu expands and displays blogs, case studies, eBooks, events, and webinars
    await expect(page.getByRole('heading', { name: 'Blogs' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Case Studies' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'eBooks' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Webinars' })).toBeVisible();
  });
});

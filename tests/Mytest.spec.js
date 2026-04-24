import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
 
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');

  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');

  await page.getByRole('button', { name: 'Login' }).click();

  const Name = await page.locator("//p[@class='oxd-userdropdown-name']").textContent()
  console.log('Name: ', Name);
  await page.getByText(Name).click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();

  await page.waitForLoadState('networkidle');
});
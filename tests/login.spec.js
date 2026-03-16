import { test, expect } from '@playwright/test';

test('Successfully Login', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login')
  await page.fill('#username','tomsmith')
  await page.fill('#password','SuperSecretPassword!')
  await page.getByRole('button', {name:'Login'}).click()
  await expect(page.locator('#flash')).toContainText(/secure area/i);
});

test('Invalid login', async({ page}) => {
  await page.goto('https://the-internet.herokuapp.com/login')
  await page.fill('#username','error')
  await page.fill('#password', 'error')
  await page.getByRole('button', {name:'Login'}).click()
  await expect(page.locator('#flash')).toContainText(/invalid/i);
})

test('form fill', async({page}) => {
  await page.goto('https://www.w3schools.com/html/html_forms.asp')
  await page.fill('#fname', 'myself')
  await page.fill('#lname', 'tester')
  await page.locator('input[type="submit"]').first().click();
})
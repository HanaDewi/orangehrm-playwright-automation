import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login OrangeHRM (POM + TypeScript)', () => {

  test('P01 - Login valid berhasil', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('Admin', 'admin123');
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.locator('.oxd-userdropdown-name')).toBeVisible();
  });

  test('N01 - Login password salah', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('Admin', 'wrongpassword');
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Invalid credentials');
  });

  test('N02 - Login field kosong', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('', '');
    const requiredMessage = page.locator('.oxd-input-field-error-message');
    await expect(requiredMessage.first()).toContainText('Required');
  });

});
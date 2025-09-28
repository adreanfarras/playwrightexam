import { test, expect } from '@playwright/test';
import { LoginPage } from './LoginPage';

test.describe('SauceDemo Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    await loginPage.loginExpectingSuccess('standard_user', 'secret_sauce');
    
  });

});

import { test as base } from '@playwright/test';
import dotenv from 'dotenv';
import { AccountPage } from '../pages/AccountPage';
import { AdminCustomersPage } from '../pages/AdminCustomersPage';
import { AdminLoginPage } from '../pages/AdminLoginPage';
import { CartPage } from '../pages/CartPage';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { LogoutPage } from '../pages/LogoutPage';
import { ProductPage } from '../pages/ProductPage';
import { RegisterPage } from '../pages/RegisterPage';
import { RegistrationSuccessPage } from '../pages/RegistrationSuccessPage';
import { SearchResultsPage } from '../pages/SearchResultsPage';

dotenv.config();

const APP_URL = process.env.WEB_APP_URL ?? 'https://tutorialsninja.com/demo/';

type PageFixtures = {
  webAppUrl: string;
  autoNavigateHomePage: boolean;
  adminLoginPage: AdminLoginPage;
  adminCustomersPage: AdminCustomersPage;
  homePage: HomePage;
  registerPage: RegisterPage;
  registrationSuccessPage: RegistrationSuccessPage;
  loginPage: LoginPage;
  accountPage: AccountPage;
  logoutPage: LogoutPage;
  searchResultsPage: SearchResultsPage;
  productPage: ProductPage;
  cartPage: CartPage;
};

export const test = base.extend<PageFixtures>({
  webAppUrl: [
    async ({}, use) => {
      await use(APP_URL);
    },
    { option: true },
  ],
  autoNavigateHomePage: [
    async ({}, use) => {
      await use(true);
    },
    { option: true },
  ],
  adminLoginPage: async ({ page }, use) => {
    await use(new AdminLoginPage(page));
  },
  adminCustomersPage: async ({ page }, use) => {
    await use(new AdminCustomersPage(page));
  },
  homePage: async ({ page, webAppUrl, autoNavigateHomePage }, use) => {
    if (autoNavigateHomePage) {
      await page.goto(webAppUrl);
    }
    await use(new HomePage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  registrationSuccessPage: async ({ page }, use) => {
    await use(new RegistrationSuccessPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  accountPage: async ({ page }, use) => {
    await use(new AccountPage(page));
  },
  logoutPage: async ({ page }, use) => {
    await use(new LogoutPage(page));
  },
  searchResultsPage: async ({ page }, use) => {
    await use(new SearchResultsPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
});

test.afterEach(async ({ page, context }) => {
  if (!page.isClosed()) {
    await page.close();
  }
  await context.close();
});

export { expect } from '@playwright/test';

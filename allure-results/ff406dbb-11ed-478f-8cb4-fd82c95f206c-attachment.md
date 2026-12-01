# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: db\opencart-customer-db.spec.ts >> New OpenCart customer matches Admin and MySQL records @master @regression @end-to-end @web @db
- Location: tests\db\opencart-customer-db.spec.ts:42:1

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost/opencart/upload/
Call log:
  - navigating to "http://localhost/opencart/upload/", waiting until "load"

```

# Test source

```ts
  1  | import { test as base } from '@playwright/test';
  2  | import dotenv from 'dotenv';
  3  | import { AccountPage } from '../pages/AccountPage';
  4  | import { AdminCustomersPage } from '../pages/AdminCustomersPage';
  5  | import { AdminLoginPage } from '../pages/AdminLoginPage';
  6  | import { CartPage } from '../pages/CartPage';
  7  | import { HomePage } from '../pages/HomePage';
  8  | import { LoginPage } from '../pages/LoginPage';
  9  | import { LogoutPage } from '../pages/LogoutPage';
  10 | import { ProductPage } from '../pages/ProductPage';
  11 | import { RegisterPage } from '../pages/RegisterPage';
  12 | import { RegistrationSuccessPage } from '../pages/RegistrationSuccessPage';
  13 | import { SearchResultsPage } from '../pages/SearchResultsPage';
  14 | 
  15 | dotenv.config();
  16 | 
  17 | const APP_URL = process.env.WEB_APP_URL ?? 'https://tutorialsninja.com/demo/';
  18 | 
  19 | type PageFixtures = {
  20 |   webAppUrl: string;
  21 |   adminLoginPage: AdminLoginPage;
  22 |   adminCustomersPage: AdminCustomersPage;
  23 |   homePage: HomePage;
  24 |   registerPage: RegisterPage;
  25 |   registrationSuccessPage: RegistrationSuccessPage;
  26 |   loginPage: LoginPage;
  27 |   accountPage: AccountPage;
  28 |   logoutPage: LogoutPage;
  29 |   searchResultsPage: SearchResultsPage;
  30 |   productPage: ProductPage;
  31 |   cartPage: CartPage;
  32 | };
  33 | 
  34 | export const test = base.extend<PageFixtures>({
  35 |   webAppUrl: [
  36 |     async ({}, use) => {
  37 |       await use(APP_URL);
  38 |     },
  39 |     { option: true },
  40 |   ],
  41 |   adminLoginPage: async ({ page }, use) => {
  42 |     await use(new AdminLoginPage(page));
  43 |   },
  44 |   adminCustomersPage: async ({ page }, use) => {
  45 |     await use(new AdminCustomersPage(page));
  46 |   },
  47 |   homePage: async ({ page, webAppUrl }, use) => {
> 48 |     await page.goto(webAppUrl);
     |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost/opencart/upload/
  49 |     await use(new HomePage(page));
  50 |   },
  51 |   registerPage: async ({ page }, use) => {
  52 |     await use(new RegisterPage(page));
  53 |   },
  54 |   registrationSuccessPage: async ({ page }, use) => {
  55 |     await use(new RegistrationSuccessPage(page));
  56 |   },
  57 |   loginPage: async ({ page }, use) => {
  58 |     await use(new LoginPage(page));
  59 |   },
  60 |   accountPage: async ({ page }, use) => {
  61 |     await use(new AccountPage(page));
  62 |   },
  63 |   logoutPage: async ({ page }, use) => {
  64 |     await use(new LogoutPage(page));
  65 |   },
  66 |   searchResultsPage: async ({ page }, use) => {
  67 |     await use(new SearchResultsPage(page));
  68 |   },
  69 |   productPage: async ({ page }, use) => {
  70 |     await use(new ProductPage(page));
  71 |   },
  72 |   cartPage: async ({ page }, use) => {
  73 |     await use(new CartPage(page));
  74 |   },
  75 | });
  76 | 
  77 | test.afterEach(async ({ page, context }) => {
  78 |   if (!page.isClosed()) {
  79 |     await page.close();
  80 |   }
  81 |   await context.close();
  82 | });
  83 | 
  84 | export { expect } from '@playwright/test';
  85 | 
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\opencart-web.spec.ts >> Customer registration flow @master @sanity @regression @web
- Location: tests\web\opencart-web.spec.ts:20:1

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Test source

```ts
  1   | import path from 'path';
  2   | import { test, expect } from '../../fixtures/pageFixtures';
  3   | import { DataProvider } from '../../utils/DataReader';
  4   | import { RandomDataUtil } from '../../utils/dataGenerator';
  5   | import { Helper } from '../../utils/helper';
  6   | 
  7   | type LoginTestData = {
  8   |   testName?: string;
  9   |   TestName?: string;
  10  |   testname?: string;
  11  |   email?: string;
  12  |   password?: string;
  13  |   expected: string;
  14  | };
  15  | 
  16  | const loginTestData = DataProvider.readCsv(
  17  |   path.resolve(__dirname, '../../testdata/opencart_logindata.csv'),
  18  | ) as LoginTestData[];
  19  | 
  20  | test('Customer registration flow @master @sanity @regression @web', async ({
  21  |   homePage,
  22  |   registerPage,
  23  |   registrationSuccessPage,
  24  |   accountPage,
  25  | }) => {
  26  |   const password = RandomDataUtil.getPassword(12);
  27  |   const customer = {
  28  |     firstName: RandomDataUtil.getFirstName(),
  29  |     lastName: RandomDataUtil.getLastName(),
  30  |     email: RandomDataUtil.getEmail().replace('@', `.${Date.now()}@`),
  31  |     telephone: RandomDataUtil.getPhoneNumber(),
  32  |     password,
  33  |   };
  34  | 
  35  |   await test.step('1) Open the storefront and navigate to registration', async () => {
  36  |     expect(await homePage.isApplicationLoaded()).toBeTruthy();
  37  |     await homePage.clickRegister();
  38  |   });
  39  | 
  40  |   await test.step('2) Verify and complete the registration form', async () => {
> 41  |     expect(await registerPage.isRegisterPageExists()).toBeTruthy();
      |                                                       ^ Error: expect(received).toBeTruthy()
  42  |     await registerPage.completeRegistration(customer);
  43  |   });
  44  | 
  45  |   await test.step('3) Verify account creation and authenticated navigation', async () => {
  46  |     expect(await registrationSuccessPage.isAccountCreated()).toBeTruthy();
  47  |     await registrationSuccessPage.clickContinue();
  48  |     expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
  49  |     expect(await accountPage.isAuthenticatedNavigationVisible()).toBeTruthy();
  50  |     await homePage.clickMyAccount();
  51  |     expect(await homePage.isLogoutOptionVisible()).toBeTruthy();
  52  |   });
  53  | 
  54  |   console.log('✅ Customer registration flow completed successfully.');
  55  | });
  56  | 
  57  | test('Valid customer login flow @master @sanity @regression @web', async ({
  58  |   homePage,
  59  |   loginPage,
  60  |   accountPage,
  61  | }) => {
  62  |   const { email, password } = Helper.getLoginDetails();
  63  | 
  64  |   await test.step('1) Open the storefront and navigate to login', async () => {
  65  |     expect(await homePage.isApplicationLoaded()).toBeTruthy();
  66  |     await homePage.clickLogin();
  67  |     expect(await loginPage.isLoginPageExists()).toBeTruthy();
  68  |   });
  69  | 
  70  |   await test.step('2) Authenticate and verify the account dashboard', async () => {
  71  |     await loginPage.login(email, password);
  72  |     expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
  73  |     expect(await accountPage.isAuthenticatedNavigationVisible()).toBeTruthy();
  74  |   });
  75  | 
  76  |   console.log('✅ Valid customer login flow completed successfully.');
  77  | });
  78  | 
  79  | test('Invalid customer login flow @master @regression @web', async ({ homePage, loginPage, accountPage }) => {
  80  |   const email = RandomDataUtil.getEmail();
  81  |   const password = RandomDataUtil.getPassword();
  82  | 
  83  |   await test.step('1) Open the storefront and navigate to login', async () => {
  84  |     expect(await homePage.isApplicationLoaded()).toBeTruthy();
  85  |     await homePage.clickLogin();
  86  |     expect(await loginPage.isLoginPageExists()).toBeTruthy();
  87  |   });
  88  | 
  89  |   await test.step('2) Submit invalid credentials and verify the warning', async () => {
  90  |     await loginPage.login(email, password);
  91  |     expect(await loginPage.isWarningVisible()).toBeTruthy();
  92  |     expect(await loginPage.getWarningMessage()).toContain(
  93  |       'Warning: No match for E-Mail Address and/or Password.',
  94  |     );
  95  |     expect(await accountPage.isMyAccountPageExists()).toBeFalsy();
  96  |   });
  97  | 
  98  |   console.log('✅ Invalid customer login flow completed successfully.');
  99  | });
  100 | 
  101 | test('Customer logout flow @master @regression @web', async ({
  102 |   homePage,
  103 |   loginPage,
  104 |   accountPage,
  105 |   logoutPage,
  106 | }) => {
  107 |   const { email, password } = Helper.getLoginDetails();
  108 | 
  109 |   await test.step('1) Log in to the customer account', async () => {
  110 |     expect(await homePage.isApplicationLoaded()).toBeTruthy();
  111 |     await homePage.clickLogin();
  112 |     await loginPage.login(email, password);
  113 |     expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
  114 |   });
  115 | 
  116 |   await test.step('2) Log out and verify unauthenticated navigation', async () => {
  117 |     await accountPage.clickLogout();
  118 |     expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
  119 |     await logoutPage.clickContinue();
  120 |     await homePage.clickMyAccount();
  121 |     expect(await homePage.isLoginOptionVisible()).toBeTruthy();
  122 |     expect(await homePage.isLogoutOptionVisible()).toBeFalsy();
  123 |   });
  124 | 
  125 |   console.log('✅ Customer logout flow completed successfully.');
  126 | });
  127 | 
  128 | test('Product search flow @master @sanity @regression @web', async ({ homePage, searchResultsPage }) => {
  129 |   const { productName } = Helper.getProductDetails();
  130 | 
  131 |   await test.step('1) Search for the known product', async () => {
  132 |     expect(await homePage.isApplicationLoaded()).toBeTruthy();
  133 |     await homePage.searchProduct(productName);
  134 |     expect(await searchResultsPage.isSearchResultsPageExists()).toBeTruthy();
  135 |   });
  136 | 
  137 |   await test.step('2) Verify the search results and product title', async () => {
  138 |     expect(await searchResultsPage.isProductDisplayed(productName)).toBeTruthy();
  139 |   });
  140 | 
  141 |   console.log('✅ Product search flow completed successfully.');
```
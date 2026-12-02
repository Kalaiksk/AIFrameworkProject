import path from 'path';
import { test, expect } from '../../fixtures/pageFixtures';
import { DataProvider } from '../../utils/DataReader';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { Helper } from '../../utils/helper';

test.describe.configure({ mode: 'serial' });

type LoginTestData = {
  testName?: string;
  TestName?: string;
  testname?: string;
  email?: string;
  password?: string;
  expected: string;
};

const loginTestData = DataProvider.readCsv(
  path.resolve(__dirname, '../../testdata/opencart_logindata.csv'),
) as LoginTestData[];

test('Customer registration flow @master @sanity @regression @web', async ({
  homePage,
  registerPage,
  registrationSuccessPage,
  accountPage,
}) => {
  const password = RandomDataUtil.getPassword(12);
  const customer = {
    firstName: RandomDataUtil.getFirstName(),
    lastName: RandomDataUtil.getLastName(),
    email: RandomDataUtil.getEmail().replace('@', `.${Date.now()}@`),
    telephone: RandomDataUtil.getPhoneNumber(),
    password,
  };

  await test.step('1) Open the storefront and navigate to registration', async () => {
    expect(await homePage.isApplicationLoaded()).toBeTruthy();
    await homePage.clickRegister();
  });

  await test.step('2) Verify and complete the registration form', async () => {
    expect(await registerPage.isRegisterPageExists()).toBeTruthy();
    await registerPage.completeRegistration(customer);
  });

  await test.step('3) Verify account creation and authenticated navigation', async () => {
    expect(await registrationSuccessPage.isAccountCreated()).toBeTruthy();
    await registrationSuccessPage.clickContinue();
    expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
    expect(await accountPage.isAuthenticatedNavigationVisible()).toBeTruthy();
    await homePage.clickMyAccount();
    expect(await homePage.isLogoutOptionVisible()).toBeTruthy();
  });

  console.log('✅ Customer registration flow completed successfully.');
});

test('Valid customer login flow @master @sanity @regression @web', async ({
  homePage,
  loginPage,
  accountPage,
}) => {
  const { email, password } = Helper.getLoginDetails();

  await test.step('1) Open the storefront and navigate to login', async () => {
    expect(await homePage.isApplicationLoaded()).toBeTruthy();
    await homePage.clickLogin();
    expect(await loginPage.isLoginPageExists()).toBeTruthy();
  });

  await test.step('2) Authenticate and verify the account dashboard', async () => {
    await loginPage.login(email, password);
    expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
    expect(await accountPage.isAuthenticatedNavigationVisible()).toBeTruthy();
  });

  console.log('✅ Valid customer login flow completed successfully.');
});

test('Invalid customer login flow @master @regression @web', async ({ homePage, loginPage, accountPage }) => {
  const email = RandomDataUtil.getEmail();
  const password = RandomDataUtil.getPassword();

  await test.step('1) Open the storefront and navigate to login', async () => {
    expect(await homePage.isApplicationLoaded()).toBeTruthy();
    await homePage.clickLogin();
    expect(await loginPage.isLoginPageExists()).toBeTruthy();
  });

  await test.step('2) Submit invalid credentials and verify the warning', async () => {
    await loginPage.login(email, password);
    expect(await loginPage.isWarningVisible()).toBeTruthy();
    expect(await loginPage.getWarningMessage()).toContain(
      'Warning: No match for E-Mail Address and/or Password.',
    );
    expect(await accountPage.isMyAccountPageExists()).toBeFalsy();
  });

  console.log('✅ Invalid customer login flow completed successfully.');
});

test('Customer logout flow @master @regression @web', async ({
  homePage,
  loginPage,
  accountPage,
  logoutPage,
}) => {
  const { email, password } = Helper.getLoginDetails();

  await test.step('1) Log in to the customer account', async () => {
    expect(await homePage.isApplicationLoaded()).toBeTruthy();
    await homePage.clickLogin();
    await loginPage.login(email, password);
    expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
  });

  await test.step('2) Log out and verify unauthenticated navigation', async () => {
    await accountPage.clickLogout();
    expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
    await logoutPage.clickContinue();
    await homePage.clickMyAccount();
    expect(await homePage.isLoginOptionVisible()).toBeTruthy();
    expect(await homePage.isLogoutOptionVisible()).toBeFalsy();
  });

  console.log('✅ Customer logout flow completed successfully.');
});

test('Product search flow @master @sanity @regression @web', async ({ homePage, searchResultsPage }) => {
  const { productName } = Helper.getProductDetails();

  await test.step('1) Search for the known product', async () => {
    expect(await homePage.isApplicationLoaded()).toBeTruthy();
    await homePage.searchProduct(productName);
    expect(await searchResultsPage.isSearchResultsPageExists()).toBeTruthy();
  });

  await test.step('2) Verify the search results and product title', async () => {
    expect(await searchResultsPage.isProductDisplayed(productName)).toBeTruthy();
  });

  console.log('✅ Product search flow completed successfully.');
});

test('Add product to shopping cart @master @sanity @regression @web', async ({ homePage, searchResultsPage }) => {
  const { productName, productQuantity, totalPrice } = Helper.getProductDetails();

  await test.step('1) Search, add the product, and verify the cart', async () => {
    expect(await homePage.isApplicationLoaded()).toBeTruthy();
    await homePage.searchProduct(productName);
    expect(await searchResultsPage.isProductDisplayed(productName)).toBeTruthy();
    const productPage = await searchResultsPage.clickProduct(productName);
    expect(await productPage.isProductDetailsDisplayed(productName)).toBeTruthy();
    await productPage.setQuantity(productQuantity);
    expect(await productPage.getProductPrice()).toContain(totalPrice);
    await productPage.addToCart();
    expect(await productPage.getAddedMessage()).toContain(
      `Success: You have added ${productName} to your shopping cart!`,
    );
    const cartPage = await homePage.openShoppingCart();
    expect(await cartPage.isCartPageExists()).toBeTruthy();
    expect(await cartPage.isProductInCart(productName)).toBeTruthy();
    expect(await cartPage.getProductQuantity(productName)).toBe(productQuantity);
    expect(await cartPage.getProductUnitPrice(productName)).toContain(totalPrice);
    expect(await cartPage.getCartTotal()).toContain(totalPrice);
  });

  console.log('✅ Add product to shopping cart completed successfully.');
});

test('End-to-end customer shopping journey @master @regression @end-to-end @web', async ({
  homePage,
  registerPage,
  registrationSuccessPage,
  accountPage,
  logoutPage,
  loginPage,
  searchResultsPage,
}) => {
  const password = RandomDataUtil.getPassword(12);
  const customer = {
    firstName: RandomDataUtil.getFirstName(),
    lastName: RandomDataUtil.getLastName(),
    email: RandomDataUtil.getEmail().replace('@', `.${Date.now()}@`),
    telephone: RandomDataUtil.getPhoneNumber(),
    password,
  };
  const { productName, productQuantity, totalPrice } = Helper.getProductDetails();

  await test.step('1) Register a new customer', async () => {
    expect(await homePage.isApplicationLoaded()).toBeTruthy();
    await homePage.clickRegister();
    expect(await registerPage.isRegisterPageExists()).toBeTruthy();
    await registerPage.completeRegistration(customer);
    expect(await registrationSuccessPage.isAccountCreated()).toBeTruthy();
    await registrationSuccessPage.clickContinue();
    expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
  });

  await test.step('2) Log out and log back in with the new customer', async () => {
    await accountPage.clickLogout();
    expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
    await logoutPage.clickContinue();
    await homePage.clickLogin();
    await loginPage.login(customer.email, customer.password);
    expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
  });

  await test.step('3) Search for the product and add it to the cart', async () => {
    await homePage.searchProduct(productName);
    expect(await searchResultsPage.isProductDisplayed(productName)).toBeTruthy();
    const productPage = await searchResultsPage.clickProduct(productName);
    expect(await productPage.isProductDetailsDisplayed(productName)).toBeTruthy();
    await productPage.setQuantity(productQuantity);
    expect(await productPage.getProductPrice()).toContain(totalPrice);
    await productPage.addToCart();
    expect(await productPage.getAddedMessage()).toContain(
      `Success: You have added ${productName} to your shopping cart!`,
    );
    const cartPage = await homePage.openShoppingCart();
    expect(await cartPage.isCartPageExists()).toBeTruthy();
    expect(await cartPage.isProductInCart(productName)).toBeTruthy();
    expect(await cartPage.getProductQuantity(productName)).toBe(productQuantity);
    expect(await cartPage.getProductUnitPrice(productName)).toContain(totalPrice);
    expect(await cartPage.getProductTotal(productName)).toContain(totalPrice);
    expect(await cartPage.getCartTotal()).toContain(totalPrice);
  });

  console.log('✅ End-to-end customer shopping journey completed successfully.');
});

for (const row of loginTestData) {
  const testName = row.testName ?? row.TestName ?? row.testname ?? 'OpenCart login data row';

  test(`${testName} login from CSV @master @regression @datadriven @web`, async ({
    homePage,
    loginPage,
    accountPage,
  }) => {
    const email = (row.email ?? '').trim();
    const password = (row.password ?? '').trim();
    const expected = row.expected.trim().toLowerCase();

    await test.step('1) Open the storefront and navigate to login', async () => {
      expect(await homePage.isApplicationLoaded()).toBeTruthy();
      await homePage.clickLogin();
    });

    await test.step('2) Submit the row credentials and verify the expected result', async () => {
      expect(['success', 'failure']).toContain(expected);
      const loginEmail = expected === 'failure' ? email.replace('@', `.${Date.now()}@`) : email;
      await loginPage.login(loginEmail, password);

      if (expected === 'success') {
        expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
      } else {
        expect(await loginPage.isWarningVisible()).toBeTruthy();
        expect(await loginPage.getWarningMessage()).toContain('Warning:');
        if (email && password) {
          expect(await loginPage.getWarningMessage()).toContain(
            'Warning: No match for E-Mail Address and/or Password.',
          );
        }
        expect(await accountPage.isMyAccountPageExists()).toBeFalsy();
      }
    });

    console.log(`✅ Data-driven login scenario "${testName}" completed successfully.`);
  });
}

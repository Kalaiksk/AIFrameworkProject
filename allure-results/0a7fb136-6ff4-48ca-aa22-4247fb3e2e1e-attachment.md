# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\opencart-web.spec.ts >> Invalidlogin login from CSV @master @regression @datadriven @web
- Location: tests\web\opencart-web.spec.ts:234:3

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "Warning: No match for E-Mail Address and/or Password."
Received string:    "Warning: Your account has exceeded allowed number of login attempts. Please try again in 1 hour."
```

# Test source

```ts
  158 |     );
  159 |     const cartPage = await homePage.openShoppingCart();
  160 |     expect(await cartPage.isCartPageExists()).toBeTruthy();
  161 |     expect(await cartPage.isProductInCart(productName)).toBeTruthy();
  162 |     expect(await cartPage.getProductQuantity(productName)).toBe(productQuantity);
  163 |     expect(await cartPage.getProductUnitPrice(productName)).toContain(totalPrice);
  164 |     expect(await cartPage.getCartTotal()).toContain(totalPrice);
  165 |   });
  166 | 
  167 |   console.log('✅ Add product to shopping cart completed successfully.');
  168 | });
  169 | 
  170 | test('End-to-end customer shopping journey @master @regression @end-to-end @web', async ({
  171 |   homePage,
  172 |   registerPage,
  173 |   registrationSuccessPage,
  174 |   accountPage,
  175 |   logoutPage,
  176 |   loginPage,
  177 |   searchResultsPage,
  178 | }) => {
  179 |   const password = RandomDataUtil.getPassword(12);
  180 |   const customer = {
  181 |     firstName: RandomDataUtil.getFirstName(),
  182 |     lastName: RandomDataUtil.getLastName(),
  183 |     email: RandomDataUtil.getEmail().replace('@', `.${Date.now()}@`),
  184 |     telephone: RandomDataUtil.getPhoneNumber(),
  185 |     password,
  186 |   };
  187 |   const { productName, productQuantity, totalPrice } = Helper.getProductDetails();
  188 | 
  189 |   await test.step('1) Register a new customer', async () => {
  190 |     expect(await homePage.isApplicationLoaded()).toBeTruthy();
  191 |     await homePage.clickRegister();
  192 |     expect(await registerPage.isRegisterPageExists()).toBeTruthy();
  193 |     await registerPage.completeRegistration(customer);
  194 |     expect(await registrationSuccessPage.isAccountCreated()).toBeTruthy();
  195 |     await registrationSuccessPage.clickContinue();
  196 |     expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
  197 |   });
  198 | 
  199 |   await test.step('2) Log out and log back in with the new customer', async () => {
  200 |     await accountPage.clickLogout();
  201 |     expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
  202 |     await logoutPage.clickContinue();
  203 |     await homePage.clickLogin();
  204 |     await loginPage.login(customer.email, customer.password);
  205 |     expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
  206 |   });
  207 | 
  208 |   await test.step('3) Search for the product and add it to the cart', async () => {
  209 |     await homePage.searchProduct(productName);
  210 |     expect(await searchResultsPage.isProductDisplayed(productName)).toBeTruthy();
  211 |     const productPage = await searchResultsPage.clickProduct(productName);
  212 |     expect(await productPage.isProductDetailsDisplayed(productName)).toBeTruthy();
  213 |     await productPage.setQuantity(productQuantity);
  214 |     expect(await productPage.getProductPrice()).toContain(totalPrice);
  215 |     await productPage.addToCart();
  216 |     expect(await productPage.getAddedMessage()).toContain(
  217 |       `Success: You have added ${productName} to your shopping cart!`,
  218 |     );
  219 |     const cartPage = await homePage.openShoppingCart();
  220 |     expect(await cartPage.isCartPageExists()).toBeTruthy();
  221 |     expect(await cartPage.isProductInCart(productName)).toBeTruthy();
  222 |     expect(await cartPage.getProductQuantity(productName)).toBe(productQuantity);
  223 |     expect(await cartPage.getProductUnitPrice(productName)).toContain(totalPrice);
  224 |     expect(await cartPage.getProductTotal(productName)).toContain(totalPrice);
  225 |     expect(await cartPage.getCartTotal()).toContain(totalPrice);
  226 |   });
  227 | 
  228 |   console.log('✅ End-to-end customer shopping journey completed successfully.');
  229 | });
  230 | 
  231 | for (const row of loginTestData) {
  232 |   const testName = row.testName ?? row.TestName ?? row.testname ?? 'OpenCart login data row';
  233 | 
  234 |   test(`${testName} login from CSV @master @regression @datadriven @web`, async ({
  235 |     homePage,
  236 |     loginPage,
  237 |     accountPage,
  238 |   }) => {
  239 |     const email = (row.email ?? '').trim();
  240 |     const password = (row.password ?? '').trim();
  241 |     const expected = row.expected.trim().toLowerCase();
  242 | 
  243 |     await test.step('1) Open the storefront and navigate to login', async () => {
  244 |       expect(await homePage.isApplicationLoaded()).toBeTruthy();
  245 |       await homePage.clickLogin();
  246 |     });
  247 | 
  248 |     await test.step('2) Submit the row credentials and verify the expected result', async () => {
  249 |       expect(['success', 'failure']).toContain(expected);
  250 |       await loginPage.login(email, password);
  251 | 
  252 |       if (expected === 'success') {
  253 |         expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
  254 |       } else {
  255 |         expect(await loginPage.isWarningVisible()).toBeTruthy();
  256 |         expect(await loginPage.getWarningMessage()).toContain('Warning:');
  257 |         if (email && password) {
> 258 |           expect(await loginPage.getWarningMessage()).toContain(
      |                                                       ^ Error: expect(received).toContain(expected) // indexOf
  259 |             'Warning: No match for E-Mail Address and/or Password.',
  260 |           );
  261 |         }
  262 |         expect(await accountPage.isMyAccountPageExists()).toBeFalsy();
  263 |       }
  264 |     });
  265 | 
  266 |     console.log(`✅ Data-driven login scenario "${testName}" completed successfully.`);
  267 |   });
  268 | }
  269 | 
```
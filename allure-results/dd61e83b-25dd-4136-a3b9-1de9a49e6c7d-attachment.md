# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\opencart-web.spec.ts >> End-to-end customer shopping journey @master @regression @end-to-end @web
- Location: tests\web\opencart-web.spec.ts:170:1

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Test source

```ts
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
  142 | });
  143 | 
  144 | test('Add product to shopping cart @master @sanity @regression @web', async ({ homePage, searchResultsPage }) => {
  145 |   const { productName, productQuantity, totalPrice } = Helper.getProductDetails();
  146 | 
  147 |   await test.step('1) Search, add the product, and verify the cart', async () => {
  148 |     expect(await homePage.isApplicationLoaded()).toBeTruthy();
  149 |     await homePage.searchProduct(productName);
  150 |     expect(await searchResultsPage.isProductDisplayed(productName)).toBeTruthy();
  151 |     const productPage = await searchResultsPage.clickProduct(productName);
  152 |     expect(await productPage.isProductDetailsDisplayed(productName)).toBeTruthy();
  153 |     await productPage.setQuantity(productQuantity);
  154 |     expect(await productPage.getProductPrice()).toContain(totalPrice);
  155 |     await productPage.addToCart();
  156 |     expect(await productPage.getAddedMessage()).toContain(
  157 |       `Success: You have added ${productName} to your shopping cart!`,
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
> 192 |     expect(await registerPage.isRegisterPageExists()).toBeTruthy();
      |                                                       ^ Error: expect(received).toBeTruthy()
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
  258 |           expect(await loginPage.getWarningMessage()).toContain(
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
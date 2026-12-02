# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\opencart-web.spec.ts >> End-to-end customer shopping journey @master @regression @end-to-end @web
- Location: tests\web\opencart-web.spec.ts:170:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.innerText: Target page, context or browser has been closed
Call log:
  - waiting for locator('.alert.alert-success')

```

# Test source

```ts
  1  | import { Locator, Page } from '@playwright/test';
  2  | 
  3  | export class ProductPage {
  4  |   private readonly page: Page;
  5  | 
  6  |   // Locators
  7  |   private readonly productTitle: Locator;
  8  |   private readonly quantityField: Locator;
  9  |   private readonly addToCartButton: Locator;
  10 |   private readonly addedMessage: Locator;
  11 |   private readonly productPrice: Locator;
  12 | 
  13 |   constructor(page: Page) {
  14 |     this.page = page;
  15 | 
  16 |     // Initialize locators with CSS selectors
  17 |     this.productTitle = page.locator('#content h1');
  18 |     this.quantityField = page.locator('#input-quantity');
  19 |     this.addToCartButton = page.getByRole('button', { name: 'Add to Cart', exact: true });
  20 |     this.addedMessage = page.locator('.alert.alert-success');
  21 |     this.productPrice = page.locator('#content .col-sm-4 h2');
  22 |   }
  23 | 
  24 |   /**
  25 |    * Checks whether the selected product details are displayed.
  26 |    * @param productName - expected product title
  27 |    * @returns Promise<boolean> - true if the product details are displayed
  28 |    */
  29 |   async isProductDetailsDisplayed(productName: string): Promise<boolean> {
  30 |     await this.productTitle.waitFor({ state: 'visible' });
  31 |     return (await this.productTitle.innerText()).trim() === productName;
  32 |   }
  33 | 
  34 |   /**
  35 |    * Sets the product quantity.
  36 |    * @param quantity - quantity to add
  37 |    * @returns Promise<void>
  38 |    */
  39 |   async setQuantity(quantity: string): Promise<void> {
  40 |     await this.quantityField.fill(quantity);
  41 |   }
  42 | 
  43 |   /**
  44 |    * Adds the product to the shopping cart.
  45 |    * @returns Promise<void>
  46 |    */
  47 |   async addToCart(): Promise<void> {
  48 |     try {
  49 |       await this.addToCartButton.click();
  50 |     } catch (error) {
  51 |       console.log('Error adding the product to the cart:', error);
  52 |       throw error;
  53 |     }
  54 |   }
  55 | 
  56 |   /**
  57 |    * Reads the product-added confirmation.
  58 |    * @returns Promise<string> - displayed confirmation text
  59 |    */
  60 |   async getAddedMessage(): Promise<string> {
> 61 |     return this.addedMessage.innerText();
     |                              ^ Error: locator.innerText: Target page, context or browser has been closed
  62 |   }
  63 | 
  64 |   /**
  65 |    * Reads the displayed product price.
  66 |    * @returns Promise<string> - displayed price text
  67 |    */
  68 |   async getProductPrice(): Promise<string> {
  69 |     return this.productPrice.innerText();
  70 |   }
  71 | }
  72 | 
```
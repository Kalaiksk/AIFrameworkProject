import { Locator, Page } from '@playwright/test';

export class ProductPage {
  private readonly page: Page;

  // Locators
  private readonly productTitle: Locator;
  private readonly quantityField: Locator;
  private readonly addToCartButton: Locator;
  private readonly addedMessage: Locator;
  private readonly productPrice: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.productTitle = page.locator('#content h1');
    this.quantityField = page.locator('#input-quantity');
    this.addToCartButton = page.getByRole('button', { name: 'Add to Cart', exact: true });
    this.addedMessage = page.locator('.alert.alert-success');
    this.productPrice = page.locator('#content .col-sm-4 h2');
  }

  /**
   * Checks whether the selected product details are displayed.
   * @param productName - expected product title
   * @returns Promise<boolean> - true if the product details are displayed
   */
  async isProductDetailsDisplayed(productName: string): Promise<boolean> {
    await this.productTitle.waitFor({ state: 'visible' });
    return (await this.productTitle.innerText()).trim() === productName;
  }

  /**
   * Sets the product quantity.
   * @param quantity - quantity to add
   * @returns Promise<void>
   */
  async setQuantity(quantity: string): Promise<void> {
    await this.quantityField.fill(quantity);
  }

  /**
   * Adds the product to the shopping cart.
   * @returns Promise<void>
   */
  async addToCart(): Promise<void> {
    try {
      await this.addToCartButton.click();
    } catch (error) {
      console.log('Error adding the product to the cart:', error);
      throw error;
    }
  }

  /**
   * Reads the product-added confirmation.
   * @returns Promise<string> - displayed confirmation text
   */
  async getAddedMessage(): Promise<string> {
    return this.addedMessage.innerText();
  }

  /**
   * Reads the displayed product price.
   * @returns Promise<string> - displayed price text
   */
  async getProductPrice(): Promise<string> {
    return this.productPrice.innerText();
  }
}

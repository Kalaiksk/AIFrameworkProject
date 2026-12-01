import { Locator, Page } from '@playwright/test';

export class CartPage {
  private readonly page: Page;

  // Locators
  private readonly cartHeading: Locator;
  private readonly productRows: Locator;
  private readonly totalsTable: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.cartHeading = page.getByRole('heading', { name: /Shopping Cart/ });
    this.productRows = page.locator('#content .table-responsive tbody tr');
    this.totalsTable = page.locator('#content table.table-bordered').nth(1);
  }

  /**
   * Checks whether the shopping cart page is displayed.
   * @returns Promise<boolean> - true if the cart is displayed
   */
  async isCartPageExists(): Promise<boolean> {
    await this.cartHeading.waitFor({ state: 'visible' });
    return true;
  }

  /**
   * Checks whether a product is present in the cart.
   * @param productName - expected product title
   * @returns Promise<boolean> - true if the product row is displayed
   */
  async isProductInCart(productName: string): Promise<boolean> {
    const productRow = this.productRows.filter({ hasText: productName });
    await productRow.waitFor({ state: 'visible' });
    return true;
  }

  /**
   * Reads the quantity of a product in the cart.
   * @param productName - product title in the cart
   * @returns Promise<string> - displayed quantity
   */
  async getProductQuantity(productName: string): Promise<string> {
    return this.productRows
      .filter({ hasText: productName })
      .locator('input[name^="quantity"]')
      .inputValue();
  }

  /**
   * Reads the unit price of a product in the cart.
   * @param productName - product title in the cart
   * @returns Promise<string> - displayed unit price
   */
  async getProductUnitPrice(productName: string): Promise<string> {
    return this.productRows
      .filter({ hasText: productName })
      .locator('td')
      .nth(4)
      .innerText();
  }

  /**
   * Reads the line total of a product in the cart.
   * @param productName - product title in the cart
   * @returns Promise<string> - displayed product total
   */
  async getProductTotal(productName: string): Promise<string> {
    return this.productRows
      .filter({ hasText: productName })
      .locator('td')
      .nth(5)
      .innerText();
  }

  /**
   * Reads the final cart total.
   * @returns Promise<string> - displayed cart total
   */
  async getCartTotal(): Promise<string> {
    return this.totalsTable.locator('tbody tr').last().locator('td').last().innerText();
  }
}

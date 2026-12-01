import { Locator, Page } from '@playwright/test';
import { ProductPage } from './ProductPage';

export class SearchResultsPage {
  private readonly page: Page;

  // Locators
  private readonly searchResultsHeading: Locator;
  private readonly productTitles: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.searchResultsHeading = page.getByRole('heading', { name: 'Products meeting the search criteria', exact: true });
    this.productTitles = page.locator('.product-thumb h4');
  }

  /**
   * Checks whether the product search results are displayed.
   * @returns Promise<boolean> - true if search results are displayed
   */
  async isSearchResultsPageExists(): Promise<boolean> {
    await this.searchResultsHeading.waitFor({ state: 'visible' });
    return true;
  }

  /**
   * Checks whether an exact product title appears in the results.
   * @param productName - expected product title
   * @returns Promise<boolean> - true if the product appears
   */
  async isProductDisplayed(productName: string): Promise<boolean> {
    const productLink = this.productTitles.getByRole('link', { name: productName, exact: true });
    await productLink.waitFor({ state: 'visible' });
    return true;
  }

  /**
   * Opens a product from the search results.
   * @param productName - exact product title to open
   * @returns Promise<ProductPage> - product details page object
   */
  async clickProduct(productName: string): Promise<ProductPage> {
    try {
      await this.productTitles.getByRole('link', { name: productName, exact: true }).click();
      return new ProductPage(this.page);
    } catch (error) {
      console.log('Error opening a product from search results:', error);
      throw error;
    }
  }
}

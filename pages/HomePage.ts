import { Locator, Page } from '@playwright/test';
import { CartPage } from './CartPage';
import { LoginPage } from './LoginPage';
import { RegisterPage } from './RegisterPage';
import { SearchResultsPage } from './SearchResultsPage';

export class HomePage {
  private readonly page: Page;

  // Locators
  private readonly myAccountLink: Locator;
  private readonly loginLink: Locator;
  private readonly registerLink: Locator;
  private readonly searchField: Locator;
  private readonly shoppingCartLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.myAccountLink = page.locator('#top-links a[title="My Account"]');
    this.loginLink = page.locator('#top-links').getByRole('link', { name: 'Login' });
    this.registerLink = page.locator('#top-links').getByRole('link', { name: 'Register' });
    this.searchField = page.locator('#search').getByPlaceholder('Search');
    this.shoppingCartLink = page.locator('#top-links a[title="Shopping Cart"]');
  }

  /**
   * Checks that the storefront header is visible.
   * @returns Promise<boolean> - true if the storefront is loaded
   */
  async isApplicationLoaded(): Promise<boolean> {
    return this.myAccountLink.isVisible();
  }

  /**
   * Opens the My Account menu.
   * @returns Promise<void>
   */
  async clickMyAccount(): Promise<void> {
    await this.myAccountLink.click();
  }

  /**
   * Opens the registration page from the My Account menu.
   * @returns Promise<RegisterPage> - registration page object
   */
  async clickRegister(): Promise<RegisterPage> {
    try {
      await this.myAccountLink.click();
      await this.registerLink.click();
      return new RegisterPage(this.page);
    } catch (error) {
      console.log('Error opening the registration page:', error);
      throw error;
    }
  }

  /**
   * Opens the login page from the My Account menu.
   * @returns Promise<LoginPage> - login page object
   */
  async clickLogin(): Promise<LoginPage> {
    try {
      await this.myAccountLink.click();
      await this.loginLink.click();
      return new LoginPage(this.page);
    } catch (error) {
      console.log('Error opening the login page:', error);
      throw error;
    }
  }

  /**
   * Searches the storefront for a product.
   * @param productName - product name to search for
   * @returns Promise<SearchResultsPage> - search results page object
   */
  async searchProduct(productName: string): Promise<SearchResultsPage> {
    try {
      await this.searchField.fill(productName);
      await this.searchField.press('Enter');
      return new SearchResultsPage(this.page);
    } catch (error) {
      console.log('Error searching for a product:', error);
      throw error;
    }
  }

  /**
   * Opens the shopping cart.
   * @returns Promise<CartPage> - shopping cart page object
   */
  async openShoppingCart(): Promise<CartPage> {
    await this.shoppingCartLink.click();
    return new CartPage(this.page);
  }

  /**
   * Checks whether the Login option is visible in the account menu.
   * @returns Promise<boolean> - true if Login is visible
   */
  async isLoginOptionVisible(): Promise<boolean> {
    return this.loginLink.isVisible();
  }

  /**
   * Checks whether the Logout option is visible in the account menu.
   * @returns Promise<boolean> - true if Logout is visible
   */
  async isLogoutOptionVisible(): Promise<boolean> {
    return this.page.locator('#top-links').getByRole('link', { name: 'Logout' }).isVisible();
  }
}

import { Locator, Page } from '@playwright/test';
import { LogoutPage } from './LogoutPage';

export class AccountPage {
  private readonly page: Page;

  // Locators
  private readonly accountHeading: Locator;
  private readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.accountHeading = page.locator('#content').getByRole('heading', { name: 'My Account', exact: true });
    this.logoutLink = page.locator('#column-right').getByRole('link', { name: 'Logout', exact: true });
  }

  /**
   * Checks whether the customer account dashboard is displayed.
   * @returns Promise<boolean> - true if the account dashboard is displayed
   */
  async isMyAccountPageExists(): Promise<boolean> {
    return this.accountHeading.isVisible();
  }

  /**
   * Checks whether authenticated account navigation is available.
   * @returns Promise<boolean> - true if the Logout navigation is visible
   */
  async isAuthenticatedNavigationVisible(): Promise<boolean> {
    await this.logoutLink.waitFor({ state: 'visible' });
    return true;
  }

  /**
   * Logs out from the customer account.
   * @returns Promise<LogoutPage> - logout confirmation page object
   */
  async clickLogout(): Promise<LogoutPage> {
    await this.logoutLink.click();
    return new LogoutPage(this.page);
  }
}

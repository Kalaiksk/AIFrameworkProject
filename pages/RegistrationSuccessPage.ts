import { Locator, Page } from '@playwright/test';
import { AccountPage } from './AccountPage';

export class RegistrationSuccessPage {
  private readonly page: Page;

  // Locators
  private readonly confirmationHeading: Locator;
  private readonly continueLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.confirmationHeading = page.getByRole('heading', { name: 'Your Account Has Been Created!', exact: true });
    this.continueLink = page.getByRole('link', { name: 'Continue', exact: true });
  }

  /**
   * Checks whether the account-created confirmation is displayed.
   * @returns Promise<boolean> - true if registration succeeded
   */
  async isAccountCreated(): Promise<boolean> {
    return this.confirmationHeading.isVisible();
  }

  /**
   * Continues from the registration confirmation to the account dashboard.
   * @returns Promise<AccountPage> - customer account page object
   */
  async clickContinue(): Promise<AccountPage> {
    await this.continueLink.click();
    return new AccountPage(this.page);
  }
}

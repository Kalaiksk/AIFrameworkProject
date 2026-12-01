import { Locator, Page } from '@playwright/test';
import { AccountPage } from './AccountPage';

export class LoginPage {
  private readonly page: Page;

  // Locators
  private readonly emailField: Locator;
  private readonly passwordField: Locator;
  private readonly loginButton: Locator;
  private readonly warningMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.emailField = page.getByLabel('E-Mail Address');
    this.passwordField = page.getByLabel('Password', { exact: true });
    this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    this.warningMessage = page.locator('.alert.alert-danger');
  }

  /**
   * Checks whether the login form is displayed.
   * @returns Promise<boolean> - true if the login form is displayed
   */
  async isLoginPageExists(): Promise<boolean> {
    return this.page.getByRole('heading', { name: 'Returning Customer', exact: true }).isVisible();
  }

  /**
   * Submits customer credentials.
   * @param email - customer email address
   * @param password - customer password
   * @returns Promise<AccountPage> - customer account page object
   */
  async login(email: string, password: string): Promise<AccountPage> {
    try {
      await this.emailField.fill(email);
      await this.passwordField.fill(password);
      await this.loginButton.click();
      return new AccountPage(this.page);
    } catch (error) {
      console.log('Error submitting customer login:', error);
      throw error;
    }
  }

  /**
   * Reads the login warning message.
   * @returns Promise<string> - displayed warning text
   */
  async getWarningMessage(): Promise<string> {
    return this.warningMessage.innerText();
  }

  /**
   * Checks whether a login warning is displayed.
   * @returns Promise<boolean> - true if a warning is displayed
   */
  async isWarningVisible(): Promise<boolean> {
    return this.warningMessage.isVisible();
  }
}

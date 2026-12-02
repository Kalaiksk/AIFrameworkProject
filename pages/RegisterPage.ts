import { Locator, Page } from '@playwright/test';
import { RegistrationSuccessPage } from './RegistrationSuccessPage';

export class RegisterPage {
  private readonly page: Page;

  // Locators
  private readonly firstNameField: Locator;
  private readonly lastNameField: Locator;
  private readonly emailField: Locator;
  private readonly telephoneField: Locator;
  private readonly passwordField: Locator;
  private readonly confirmPasswordField: Locator;
  private readonly privacyPolicyCheckbox: Locator;
  private readonly continueButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.firstNameField = page.getByLabel('First Name');
    this.lastNameField = page.getByLabel('Last Name');
    this.emailField = page.getByLabel('E-Mail');
    this.telephoneField = page.getByLabel('Telephone');
    this.passwordField = page.getByLabel('Password', { exact: true });
    this.confirmPasswordField = page.getByLabel('Password Confirm');
    this.privacyPolicyCheckbox = page.locator('input[name="agree"]');
    this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });
  }

  /**
   * Checks whether the registration form is displayed.
   * @returns Promise<boolean> - true if the registration form is displayed
   */
  async isRegisterPageExists(): Promise<boolean> {
    await this.page.getByRole('heading', { name: 'Register Account', exact: true }).waitFor({ state: 'visible' });
    return true;
  }

  /**
   * Completes and submits the customer registration form.
   * @param customer - customer registration details
   * @returns Promise<RegistrationSuccessPage> - registration confirmation page object
   */
  async completeRegistration(customer: {
    firstName: string;
    lastName: string;
    email: string;
    telephone: string;
    password: string;
  }): Promise<RegistrationSuccessPage> {
    try {
      await this.firstNameField.fill(customer.firstName);
      await this.lastNameField.fill(customer.lastName);
      await this.emailField.fill(customer.email);
      await this.telephoneField.fill(customer.telephone);
      await this.passwordField.fill(customer.password);
      await this.confirmPasswordField.fill(customer.password);
      await this.privacyPolicyCheckbox.check();
      await this.continueButton.click();
      return new RegistrationSuccessPage(this.page);
    } catch (error) {
      console.log('Error completing customer registration:', error);
      throw error;
    }
  }
}

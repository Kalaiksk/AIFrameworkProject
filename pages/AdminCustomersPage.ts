import { Locator, Page } from '@playwright/test';

export type AdminCustomerDetails = {
  firstName: string;
  lastName: string;
  email: string;
  status: string;
};

export class AdminCustomersPage {
  private readonly page: Page;
  private readonly customersMenu: Locator;
  private readonly customerListLink: Locator;
  private readonly emailFilter: Locator;
  private readonly filterButton: Locator;
  private readonly customerRows: Locator;

  constructor(page: Page) {
    this.page = page;
    this.customersMenu = page.locator('#menu-customer > a');
    this.customerListLink = page.locator('#menu-customer a[href*="route=customer/customer"]');
    this.emailFilter = page.locator('input[name="filter_email"]');
    this.filterButton = page.locator('#button-filter');
    this.customerRows = page.locator('#form-customer tbody tr');
  }

  async openCustomerList(): Promise<void> {
    await this.customersMenu.click();
    await this.customerListLink.click();
  }

  async searchCustomer(email: string): Promise<Locator> {
    await this.emailFilter.fill(email);
    await this.filterButton.click();
    return this.customerRows.filter({ has: this.page.getByText(email, { exact: true }) });
  }

  async openCustomerDetails(customerRow: Locator): Promise<void> {
    await customerRow.locator('a[title="Edit"]').click();
  }

  async getCustomerDetails(): Promise<AdminCustomerDetails> {
    return {
      firstName: await this.page.locator('input[name="firstname"]').inputValue(),
      lastName: await this.page.locator('input[name="lastname"]').inputValue(),
      email: await this.page.locator('input[name="email"]').inputValue(),
      status: await this.page.locator('select[name="status"]').inputValue(),
    };
  }
}

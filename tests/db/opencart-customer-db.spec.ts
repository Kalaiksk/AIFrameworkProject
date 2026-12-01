import type { RowDataPacket, ResultSetHeader } from 'mysql2/promise';
import dotenv from 'dotenv';
import { test, expect } from '../../fixtures/pageFixtures';
import { executeQuery } from '../../utils/dbClient';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

const WEB_APP_URL = requiredEnv('DB_TEST_WEB_APP_URL');
const ADMIN_APP_URL = requiredEnv('DB_TEST_ADMIN_URL');
const ADMIN_USERNAME = requiredEnv('ADMIN_USERNAME');
const ADMIN_PASSWORD = requiredEnv('ADMIN_PASSWORD');
const EXPECTED_CUSTOMER_STATUS = 1;

test.use({ webAppUrl: WEB_APP_URL, autoNavigateHomePage: false });

interface CustomerRecord extends RowDataPacket {
  customer_id: number;
  firstname: string;
  lastname: string;
  email: string;
  status: number;
  date_added?: Date | string;
}

interface ColumnRecord extends RowDataPacket {
  Field: string;
}

interface ReadinessRecord extends RowDataPacket {
  ready: number;
}

test('New OpenCart customer matches Admin and MySQL records @master @regression @end-to-end @web @db', async ({
  page,
  homePage,
  registerPage,
  registrationSuccessPage,
  adminLoginPage,
  adminCustomersPage,
}) => {
  const password = RandomDataUtil.getPassword(12);
  const customer = {
    firstName: RandomDataUtil.getFirstName(),
    lastName: RandomDataUtil.getLastName(),
    email: RandomDataUtil.getEmail().replace('@', `.${Date.now()}@`),
    telephone: RandomDataUtil.getPhoneNumber(),
    password,
  };
  let cleanupRequired = false;
  let validationPassed = false;

  try {
    await test.step('1) Confirm the MySQL service is ready before registering a customer', async () => {
      const [rows] = await executeQuery<ReadinessRecord[]>('SELECT 1 AS ready');
      expect(rows[0]?.ready, 'The MySQL readiness query should return 1').toBe(1);
    });

    await test.step('2) Register a uniquely generated customer through the storefront', async () => {
      await page.goto(WEB_APP_URL);
      expect(await homePage.isApplicationLoaded(), 'The OpenCart storefront should be loaded').toBeTruthy();

      await homePage.clickRegister();
      expect(await registerPage.isRegisterPageExists(), 'The customer registration form should be displayed').toBeTruthy();

      cleanupRequired = true;
      await registerPage.completeRegistration(customer);
      expect(
        await registrationSuccessPage.isAccountCreated(),
        'The account-created confirmation should be displayed',
      ).toBeTruthy();
    });

    await test.step('3) Verify the same customer in the OpenCart Admin Portal', async () => {
      await page.goto(ADMIN_APP_URL);
      await adminLoginPage.login(ADMIN_USERNAME, ADMIN_PASSWORD);
      expect(await adminLoginPage.isLoggedIn(), 'The Admin Portal login should succeed').toBeTruthy();

      await adminCustomersPage.openCustomerList();
      const customerRow = await adminCustomersPage.searchCustomer(customer.email);
      await expect(customerRow, 'Exactly one matching customer should appear in the Admin Portal').toHaveCount(1);
      await adminCustomersPage.openCustomerDetails(customerRow);

      const adminCustomer = await adminCustomersPage.getCustomerDetails();
      expect(adminCustomer.firstName, 'Admin first name should match the registered customer').toBe(customer.firstName);
      expect(adminCustomer.lastName, 'Admin last name should match the registered customer').toBe(customer.lastName);
      expect(adminCustomer.email, 'Admin email should match the registered customer').toBe(customer.email);
      expect(adminCustomer.status, 'A newly registered customer should be enabled in Admin').toBe(
        String(EXPECTED_CUSTOMER_STATUS),
      );
    });

    await test.step('4) Verify the same customer in the oc_customer table', async () => {
      const [columns] = await executeQuery<ColumnRecord[]>('SHOW COLUMNS FROM oc_customer');
      const hasDateAdded = columns.some((column) => column.Field === 'date_added');
      const selectedColumns = [
        'customer_id',
        'firstname',
        'lastname',
        'email',
        'status',
        ...(hasDateAdded ? ['date_added'] : []),
      ].join(', ');
      const [customers] = await executeQuery<CustomerRecord[]>(
        `SELECT ${selectedColumns} FROM oc_customer WHERE email = ?`,
        [customer.email],
      );

      expect(customers, 'Exactly one matching customer should exist in MySQL').toHaveLength(1);

      const [databaseCustomer] = customers;
      expect(databaseCustomer.firstname, 'Database first name should match the registered customer').toBe(
        customer.firstName,
      );
      expect(databaseCustomer.lastname, 'Database last name should match the registered customer').toBe(
        customer.lastName,
      );
      expect(databaseCustomer.email, 'Database email should match the registered customer').toBe(customer.email);
      expect(Number(databaseCustomer.status), 'Database status should be enabled').toBe(EXPECTED_CUSTOMER_STATUS);
      if (hasDateAdded) {
        expect(databaseCustomer.date_added, 'The date_added value should be populated when the column exists').toBeTruthy();
      }
    });
    validationPassed = true;
  } finally {
    if (cleanupRequired) {
      await test.step('5) Remove the generated customer from MySQL', async () => {
        const [cleanupResult] = await executeQuery<ResultSetHeader>(
          'DELETE FROM oc_customer WHERE email = ?',
          [customer.email],
        );
        if (validationPassed) {
          expect(cleanupResult.affectedRows, 'The generated customer record should be cleaned up').toBe(1);
        }
      });
    }
  }
});

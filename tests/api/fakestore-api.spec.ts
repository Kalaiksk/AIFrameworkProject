import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import dotenv from 'dotenv';
import path from 'path';
import { Routes } from '../../api/endpoints/routes';
import { DataProvider } from '../../utils/DataReader';
import { RandomDataUtil } from '../../utils/dataGenerator';

//dotenv.config(
//  {
//    path: path.resolve(process.cwd(), '.env'),
//  override: true
//  });

const envResult = dotenv.config({
    path: path.resolve(process.cwd(), '.env'),
    override: true
});

  console.log('ENV file path:', path.resolve(process.cwd(), '.env'));
console.log('ENV loading error:', envResult.error?.message ?? 'None');
console.log('API_USERNAME loaded:', Boolean(process.env.API_USERNAME));
console.log('API_PASSWORD loaded:', Boolean(process.env.API_PASSWORD));

test.describe('FakeStore API Tests', () => {
  // ---------------------------------------------------------
  // Configuration
  // ---------------------------------------------------------

  const BASE_URL = (process.env.API_BASE_URL || Routes.BASE_URL).replace(/\/$/, '');
  const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? 1);
  const USER_ID = Number(process.env.USER_ID ?? 1);
  const CART_ID = Number(process.env.CART_ID ?? 1);
  const LIMIT = Number(process.env.LIMIT ?? 5);
  const START_DATE = process.env.START_DATE ?? '';
  const END_DATE = process.env.END_DATE ?? '';

  // ---------------------------------------------------------
  // Authentication
  // ---------------------------------------------------------

 /* test('POST - Successful login @master @sanity @api', async ({ request }) => {
    const username = process.env.USERNAME ?? '';
    const password = process.env.PASSWORD ?? '';

        expect(username, 'USERNAME must be configured for successful authentication').not.toBe('');
    expect(password, 'PASSWORD must be configured for successful authentication').not.toBe('');

    const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
      data: { username, password },
    });

    //api response
    console.log('Status:', response.status());
    console.log('Response:', await response.text());

    expect(response.status(), 'Successful authentication should return status 200').toBe(200);

    const responseBody = await response.json();

    expect(responseBody.token, 'The login response should contain a token').toEqual(expect.any(String));
    expect(responseBody.token.length, 'The authentication token should not be empty').toBeGreaterThan(0);
  });*/
//sample
test('POST - Successful login test @master @sanity @api', async ({ request }) => {
 const username = process.env.API_USERNAME ?? '';
    const password = process.env.API_PASSWORD ?? '';

    console.log('API_USERNAME:', process.env.API_USERNAME);
console.log('API_PASSWORD loaded:', !!process.env.API_PASSWORD);

    expect(username).not.toBe('');
    expect(password).not.toBe('');
    const payload = {
         username,
        password
    };

    const response = await request.post(
        `${BASE_URL}${Routes.AUTH_LOGIN}`,
        { data: payload }
    );

   expect(response.status(),
        'Successful authentication should return status 201'
    ).toBe(201);

    const responseBody = await response.json();

    console.log('Login Response:', responseBody);

    expect(responseBody.token).toEqual(expect.any(String));
    expect(responseBody.token.length).toBeGreaterThan(0);
      console.log('Login successful. Token received.');
});
//
  test('POST - Invalid login @master @regression @api', async ({ request }) => {
    const payload = RandomDataUtil.generateInvalidLoginPayload();
    const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, { data: payload });

    expect(response.status(), 'Invalid credentials should return status 401').toBe(401);

    const errorMessage = await response.text();

    expect(errorMessage).toBe('username or password is incorrect');
  });

  // ---------------------------------------------------------
  // Products - GET
  // ---------------------------------------------------------

  test('GET - All products @master @sanity @api', async ({ request }) => {
    const response = await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`);

    expect(response.status(), 'Getting all products should return status 200').toBe(200);

    const products = await response.json();

    expect(Array.isArray(products), 'The products response should be an array').toBeTruthy();
    expect(products.length, 'At least one product should be returned').toBeGreaterThan(0);

    for (const product of products) {
      expect(product.id).toEqual(expect.any(Number));
      expect(product.title).toEqual(expect.any(String));
      expect(product.price).toEqual(expect.any(Number));
      expect(product.category).toEqual(expect.any(String));
      expect(product.image).toEqual(expect.any(String));
    }
  });

  test('GET - Product by ID @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Getting a product by ID should return status 200').toBe(200);

    const product = await response.json();

    expect(product.id).toBe(PRODUCT_ID);
    expect(product.title).toEqual(expect.any(String));
    expect(product.price).toEqual(expect.any(Number));
    expect(product.description).toEqual(expect.any(String));
    expect(product.category).toEqual(expect.any(String));
    expect(product.image).toEqual(expect.any(String));
  });

  test('GET - Products with limit @master @regression @api', async ({ request }) => {
    const route = Routes.GET_PRODUCTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Getting products with a limit should return status 200').toBe(200);

    const products = await response.json();

    expect(Array.isArray(products), 'The limited products response should be an array').toBeTruthy();
    expect(products.length, 'The response should contain the requested number of products').toBe(LIMIT);
  });

  test('GET - Products sorted ascending @master @regression @api', async ({ request }) => {
    const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'asc');
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Ascending product sorting should return status 200').toBe(200);

    const products = await response.json();
    const productIds = products.map((product: { id: number }) => product.id);

    expect(productIds).toEqual([...productIds].sort((first, second) => first - second));
  });

  test('GET - Products sorted descending @master @regression @api', async ({ request }) => {
    const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'desc');
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Descending product sorting should return status 200').toBe(200);

    const products = await response.json();
    const productIds = products.map((product: { id: number }) => product.id);

    expect(productIds).toEqual([...productIds].sort((first, second) => second - first));
  });

  test('GET - All product categories @master @sanity @api', async ({ request }) => {
    const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CATEGORIES}`);

    expect(response.status(), 'Getting product categories should return status 200').toBe(200);

    const categories = await response.json();

    expect(Array.isArray(categories), 'The categories response should be an array').toBeTruthy();
    expect(categories.length, 'At least one category should be returned').toBeGreaterThan(0);
    expect(categories.every((category: unknown) => typeof category === 'string')).toBeTruthy();
  });

  test('GET - Products by category @master @regression @api', async ({ request }) => {
    const category = 'electronics';
    const route = Routes.GET_PRODUCTS_BY_CATEGORY.replace('{category}', encodeURIComponent(category));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Getting products by category should return status 200').toBe(200);

    const products = await response.json();

    expect(Array.isArray(products), 'The category products response should be an array').toBeTruthy();
    expect(products.length, 'The selected category should contain products').toBeGreaterThan(0);

    for (const product of products) {
      expect(product.category).toBe(category);
    }
  });

  // ---------------------------------------------------------
  // Products - POST / PUT / DELETE
  // ---------------------------------------------------------

  test('POST - Create product @master @regression @api', async ({ request }) => {
    const payload = RandomDataUtil.generateProductPayload();
    const response = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, { data: payload });

    expect(response.status(), 'Creating a product should return status 201').toBe(201);

    const createdProduct = await response.json();

    expect(createdProduct.id, 'The created product should have an ID').toEqual(expect.any(Number));
    expect(createdProduct).toEqual(expect.objectContaining(payload));

    const deleteRoute = Routes.DELETE_PRODUCT.replace('{id}', String(createdProduct.id));
    const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);

    expect(deleteResponse.status(), 'The created product should be cleaned up successfully').toBe(200);
  });

  test('PUT - Update product @master @regression @api', async ({ request }) => {
    const payload = RandomDataUtil.generateUpdatedProductPayload();
    const route = Routes.UPDATE_PRODUCT.replace('{id}', String(PRODUCT_ID));
    const response = await request.put(`${BASE_URL}${route}`, { data: payload });

    expect(response.status(), 'Updating a product should return status 200').toBe(200);

    const updatedProduct = await response.json();

    expect(updatedProduct.id).toBe(PRODUCT_ID);
    expect(updatedProduct).toEqual(expect.objectContaining(payload));
  });

  test('DELETE - Product @master @regression @api', async ({ request }) => {
    const route = Routes.DELETE_PRODUCT.replace('{id}', String(PRODUCT_ID));
    const response = await request.delete(`${BASE_URL}${route}`);

    expect(response.status(), 'Deleting a product should return status 200').toBe(200);

    const deletedProduct = await response.json();

    expect(deletedProduct.id).toBe(PRODUCT_ID);
  });

  // ---------------------------------------------------------
  // Users - GET
  // ---------------------------------------------------------

  test('GET - All users @master @sanity @api', async ({ request }) => {
    const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);

    expect(response.status(), 'Getting all users should return status 200').toBe(200);

    const users = await response.json();

    expect(Array.isArray(users), 'The users response should be an array').toBeTruthy();
    expect(users.length, 'At least one user should be returned').toBeGreaterThan(0);

    for (const user of users) {
      expect(user.id).toEqual(expect.any(Number));
      expect(user.email).toEqual(expect.any(String));
      expect(user.username).toEqual(expect.any(String));
      expect(user.name).toEqual(expect.any(Object));
      expect(user.address).toEqual(expect.any(Object));
      expect(user.phone).toEqual(expect.any(String));
    }
  });

  test('GET - User by ID @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Getting a user by ID should return status 200').toBe(200);

    const user = await response.json();

    expect(user.id).toBe(USER_ID);
    expect(user.email).toEqual(expect.any(String));
    expect(user.username).toEqual(expect.any(String));
    expect(user.name.firstname).toEqual(expect.any(String));
    expect(user.name.lastname).toEqual(expect.any(String));
    expect(user.address).toEqual(expect.any(Object));
    expect(user.phone).toEqual(expect.any(String));
  });

  test('GET - Users with limit @master @regression @api', async ({ request }) => {
    const route = Routes.GET_USERS_WITH_LIMIT.replace('{limit}', String(LIMIT));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Getting users with a limit should return status 200').toBe(200);

    const users = await response.json();

    expect(Array.isArray(users), 'The limited users response should be an array').toBeTruthy();
    expect(users.length, 'The response should contain the requested number of users').toBe(LIMIT);
  });

  test('GET - Users sorted ascending @master @regression @api', async ({ request }) => {
    const route = Routes.GET_USERS_SORTED.replace('{order}', 'asc');
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Ascending user sorting should return status 200').toBe(200);

    const users = await response.json();
    const userIds = users.map((user: { id: number }) => user.id);

    expect(userIds).toEqual([...userIds].sort((first, second) => first - second));
  });

  test('GET - Users sorted descending @master @regression @api', async ({ request }) => {
    const route = Routes.GET_USERS_SORTED.replace('{order}', 'desc');
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Descending user sorting should return status 200').toBe(200);

    const users = await response.json();
    const userIds = users.map((user: { id: number }) => user.id);

    expect(userIds).toEqual([...userIds].sort((first, second) => second - first));
  });

  // ---------------------------------------------------------
  // Users - POST / PUT / DELETE
  // ---------------------------------------------------------

  test('POST - Create user @master @regression @api', async ({ request }) => {
    const payload = RandomDataUtil.generateUserPayload();
    const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: payload });

    expect(response.status(), 'Creating a user should return status 201').toBe(201);

    const createdUser = await response.json();

    expect(createdUser, 'The create response should contain the generated user ID').toEqual({
      id: expect.any(Number),
    });

    const deleteRoute = Routes.DELETE_USER.replace('{id}', String(createdUser.id));
    const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);

    expect(deleteResponse.status(), 'The created user should be cleaned up successfully').toBe(200);
  });

  test('PUT - Update user @master @regression @api', async ({ request }) => {
    const payload = RandomDataUtil.generateUserUpdatePayload();
    const route = Routes.UPDATE_USER.replace('{id}', String(USER_ID));
    const response = await request.put(`${BASE_URL}${route}`, { data: payload });

    expect(response.status(), 'Updating a user should return status 200').toBe(200);

    const updatedUser = await response.json();

    expect(updatedUser).toEqual(expect.objectContaining(payload));
  });

  test('DELETE - User @master @regression @api', async ({ request }) => {
    const route = Routes.DELETE_USER.replace('{id}', String(USER_ID));
    const response = await request.delete(`${BASE_URL}${route}`);

    expect(response.status(), 'Deleting a user should return status 200').toBe(200);

    const deletedUser = await response.json();

    expect(deletedUser.id).toBe(USER_ID);
  });

  // ---------------------------------------------------------
  // Carts - GET
  // ---------------------------------------------------------

  test('GET - All carts @master @sanity @api', async ({ request }) => {
    const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CARTS}`);

    expect(response.status(), 'Getting all carts should return status 200').toBe(200);

    const carts = await response.json();

    expect(Array.isArray(carts), 'The carts response should be an array').toBeTruthy();
    expect(carts.length, 'At least one cart should be returned').toBeGreaterThan(0);

    for (const cart of carts) {
      expect(cart.id).toEqual(expect.any(Number));
      expect(cart.userId).toEqual(expect.any(Number));
      expect(cart.date).toEqual(expect.any(String));
      expect(Array.isArray(cart.products)).toBeTruthy();
    }
  });

  test('GET - Cart by ID @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Getting a cart by ID should return status 200').toBe(200);

    const cart = await response.json();

    expect(cart.id).toBe(CART_ID);
    expect(cart.userId).toEqual(expect.any(Number));
    expect(cart.date).toEqual(expect.any(String));
    expect(Array.isArray(cart.products)).toBeTruthy();
  });

  test('GET - Carts by date range @master @regression @api', async ({ request }) => {
    const route = Routes.GET_CARTS_BY_DATE_RANGE
      .replace('{startdate}', encodeURIComponent(START_DATE))
      .replace('{enddate}', encodeURIComponent(END_DATE));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Filtering carts by date range should return status 200').toBe(200);

    const carts = await response.json();

    expect(Array.isArray(carts), 'The date-filtered carts response should be an array').toBeTruthy();

    const startTime = new Date(START_DATE).getTime();
    const endTime = new Date(END_DATE).getTime();

    for (const cart of carts) {
      const cartTime = new Date(cart.date).getTime();

      expect(Number.isNaN(cartTime), 'Each cart should have a valid date').toBeFalsy();
      expect(cartTime).toBeGreaterThanOrEqual(startTime);
      expect(cartTime).toBeLessThanOrEqual(endTime);
    }
  });

  test('GET - Carts by user ID @master @regression @api', async ({ request }) => {
    const route = Routes.GET_USER_CART.replace('{userId}', String(USER_ID));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Getting carts for a user should return status 200').toBe(200);

    const carts = await response.json();

    expect(Array.isArray(carts), 'The user carts response should be an array').toBeTruthy();

    for (const cart of carts) {
      expect(cart.userId).toBe(USER_ID);
    }
  });

  test('GET - Carts with limit @master @regression @api', async ({ request }) => {
    const route = Routes.GET_CARTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Getting carts with a limit should return status 200').toBe(200);

    const carts = await response.json();

    expect(Array.isArray(carts), 'The limited carts response should be an array').toBeTruthy();
    expect(carts.length, 'The response should contain the requested number of carts').toBe(LIMIT);
  });

  test('GET - Carts sorted ascending @master @regression @api', async ({ request }) => {
    const route = Routes.GET_CARTS_SORTED.replace('{order}', 'asc');
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Ascending cart sorting should return status 200').toBe(200);

    const carts = await response.json();
    const cartIds = carts.map((cart: { id: number }) => cart.id);

    expect(cartIds).toEqual([...cartIds].sort((first, second) => first - second));
  });

  test('GET - Carts sorted descending @master @regression @api', async ({ request }) => {
    const route = Routes.GET_CARTS_SORTED.replace('{order}', 'desc');
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Descending cart sorting should return status 200').toBe(200);

    const carts = await response.json();
    const cartIds = carts.map((cart: { id: number }) => cart.id);

    expect(cartIds).toEqual([...cartIds].sort((first, second) => second - first));
  });

  // ---------------------------------------------------------
  // Carts - POST / PUT / DELETE
  // ---------------------------------------------------------

  test('POST - Create cart @master @regression @api', async ({ request }) => {
    const payload = RandomDataUtil.generateCartPayload(USER_ID);
    const response = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: payload });

    expect(response.status(), 'Creating a cart should return status 201').toBe(201);

    const createdCart = await response.json();

    expect(createdCart.id, 'The created cart should have an ID').toEqual(expect.any(Number));
    expect(createdCart).toEqual(expect.objectContaining(payload));

    const deleteRoute = Routes.DELETE_CART.replace('{id}', String(createdCart.id));
    const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);

    expect(deleteResponse.status(), 'The created cart should be cleaned up successfully').toBe(200);
  });

  test('PUT - Update cart @master @regression @api', async ({ request }) => {
    const payload = RandomDataUtil.generateUpdatedCartPayload(USER_ID);
    const route = Routes.UPDATE_CART.replace('{id}', String(CART_ID));
    const response = await request.put(`${BASE_URL}${route}`, { data: payload });

    expect(response.status(), 'Updating a cart should return status 200').toBe(200);

    const updatedCart = await response.json();

    expect(updatedCart.id).toBe(CART_ID);
    expect(updatedCart.userId).toBe(USER_ID);
    expect(updatedCart.products[0].quantity).toBe(payload.products[0].quantity);
  });

  test('DELETE - Cart @master @regression @api', async ({ request }) => {
    const route = Routes.DELETE_CART.replace('{id}', String(CART_ID));
    const response = await request.delete(`${BASE_URL}${route}`);

    expect(response.status(), 'Deleting a cart should return status 200').toBe(200);

    const deletedCart = await response.json();

    expect(deletedCart.id).toBe(CART_ID);
  });

  // ---------------------------------------------------------
  // JSON Schema Validation
  // ---------------------------------------------------------

  test('SCHEMA - Product response @master @regression @api', async ({ request }) => {
    const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status()).toBe(200);

    const product = await response.json();
    const schema = DataProvider.readJson(path.resolve(__dirname, '../../api/schemas/product_api_schema.json'));
    const validate = new Ajv().compile(schema);
    const isValid = validate(product);

    expect(isValid, `Product schema validation errors: ${JSON.stringify(validate.errors)}`).toBeTruthy();
  });

  test('SCHEMA - User response @master @regression @api', async ({ request }) => {
    const route = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status()).toBe(200);

    const user = await response.json();
    const schema = DataProvider.readJson(path.resolve(__dirname, '../../api/schemas/user_api_schema.json'));
    const validate = new Ajv().compile(schema);
    const isValid = validate(user);

    expect(isValid, `User schema validation errors: ${JSON.stringify(validate.errors)}`).toBeTruthy();
  });

  test('SCHEMA - Cart response @master @regression @api', async ({ request }) => {
    const route = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status()).toBe(200);

    const cart = await response.json();
    const schema = DataProvider.readJson(path.resolve(__dirname, '../../api/schemas/cart_api_schema.json'));
    const validate = new Ajv().compile(schema);
    const isValid = validate(cart);

    expect(isValid, `Cart schema validation errors: ${JSON.stringify(validate.errors)}`).toBeTruthy();
  });
});

// ---------------------------------------------------------
// Product CRUD Workflow
// ---------------------------------------------------------

test.describe.serial('Product CRUD Workflow', () => {
  const BASE_URL = (process.env.API_BASE_URL || Routes.BASE_URL).replace(/\/$/, '');

  test('POST, PUT, DELETE - Product workflow @master @regression @api', async ({ request }) => {
    const createPayload = RandomDataUtil.generateProductPayload();
    const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, {
      data: createPayload,
    });

    expect(createResponse.status()).toBe(201);
    const createdProduct = await createResponse.json();
    const productId = createdProduct.id;

    expect(productId, 'The created product must have an ID for subsequent operations').toEqual(
      expect.any(Number),
    );

    const updatePayload = RandomDataUtil.generateUpdatedProductPayload();
    const updateRoute = Routes.UPDATE_PRODUCT.replace('{id}', String(productId));
    const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, {
      data: updatePayload,
    });

    expect(updateResponse.status()).toBe(200);
    const updatedProduct = await updateResponse.json();
    expect(updatedProduct.id).toBe(productId);
    expect(updatedProduct).toEqual(expect.objectContaining(updatePayload));

    const deleteRoute = Routes.DELETE_PRODUCT.replace('{id}', String(productId));
    const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);

    expect(deleteResponse.status()).toBe(200);
  });
});

// ---------------------------------------------------------
// User CRUD Workflow
// ---------------------------------------------------------

test.describe.serial('User CRUD Workflow', () => {
  const BASE_URL = (process.env.API_BASE_URL || Routes.BASE_URL).replace(/\/$/, '');

  test('POST, PUT, DELETE - User workflow @master @regression @api', async ({ request }) => {
    const createPayload = RandomDataUtil.generateUserPayload();
    const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, {
      data: createPayload,
    });

    expect(createResponse.status()).toBe(201);
    const createdUser = await createResponse.json();
    const userId = createdUser.id;

    expect(userId, 'The created user must have an ID for subsequent operations').toEqual(
      expect.any(Number),
    );

    const updatePayload = RandomDataUtil.generateUserUpdatePayload();
    const updateRoute = Routes.UPDATE_USER.replace('{id}', String(userId));
    const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, {
      data: updatePayload,
    });

    expect(updateResponse.status()).toBe(200);
    const updatedUser = await updateResponse.json();
    expect(updatedUser).toEqual(expect.objectContaining(updatePayload));

    const deleteRoute = Routes.DELETE_USER.replace('{id}', String(userId));
    const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);

    expect(deleteResponse.status()).toBe(200);
  });
});

// ---------------------------------------------------------
// Cart CRUD Workflow
// ---------------------------------------------------------

test.describe.serial('Cart CRUD Workflow', () => {
  const BASE_URL = (process.env.API_BASE_URL || Routes.BASE_URL).replace(/\/$/, '');
  const USER_ID = Number(process.env.USER_ID ?? 1);

  test('POST, PUT, DELETE - Cart workflow @master @regression @api', async ({ request }) => {
    const createPayload = RandomDataUtil.generateCartPayload(USER_ID);
    const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, {
      data: createPayload,
    });

    expect(createResponse.status()).toBe(201);
    const createdCart = await createResponse.json();
    const cartId = createdCart.id;

    expect(cartId, 'The created cart must have an ID for subsequent operations').toEqual(
      expect.any(Number),
    );
    expect(createdCart.userId).toBe(USER_ID);
    expect(createdCart.products).toEqual(createPayload.products);

    const updatePayload = RandomDataUtil.generateUpdatedCartPayload(USER_ID);
    updatePayload.products[0].productId = createdCart.products[0].productId;
    const updateRoute = Routes.UPDATE_CART.replace('{id}', String(cartId));
    const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, {
      data: updatePayload,
    });

    expect(updateResponse.status()).toBe(200);
    const updatedCart = await updateResponse.json();
    expect(updatedCart.id).toBe(cartId);
    expect(updatedCart.products[0].quantity).toBe(updatePayload.products[0].quantity);

    const deleteRoute = Routes.DELETE_CART.replace('{id}', String(cartId));
    const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);

    expect(deleteResponse.status()).toBe(200);
  });
});

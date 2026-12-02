# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\fakestore-api.spec.ts >> FakeStore API Tests >> POST - Successful login test @master @sanity @api
- Location: tests\api\fakestore-api.spec.ts:65:1

# Error details

```
Error: expect(received).not.toBe(expected) // Object.is equality

Expected: not ""
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | import Ajv from 'ajv';
  3   | import dotenv from 'dotenv';
  4   | import path from 'path';
  5   | import { Routes } from '../../api/endpoints/routes';
  6   | import { DataProvider } from '../../utils/DataReader';
  7   | import { RandomDataUtil } from '../../utils/dataGenerator';
  8   | 
  9   | //dotenv.config(
  10  | //  {
  11  | //    path: path.resolve(process.cwd(), '.env'),
  12  | //  override: true
  13  | //  });
  14  | 
  15  | const envResult = dotenv.config({
  16  |     path: path.resolve(process.cwd(), '.env'),
  17  |     override: true
  18  | });
  19  | 
  20  |   console.log('ENV file path:', path.resolve(process.cwd(), '.env'));
  21  | console.log('ENV loading error:', envResult.error?.message ?? 'None');
  22  | console.log('API_USERNAME loaded:', Boolean(process.env.API_USERNAME));
  23  | console.log('API_PASSWORD loaded:', Boolean(process.env.API_PASSWORD));
  24  | 
  25  | test.describe('FakeStore API Tests', () => {
  26  |   // ---------------------------------------------------------
  27  |   // Configuration
  28  |   // ---------------------------------------------------------
  29  | 
  30  |   const BASE_URL = (process.env.API_BASE_URL || Routes.BASE_URL).replace(/\/$/, '');
  31  |   const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? 1);
  32  |   const USER_ID = Number(process.env.USER_ID ?? 1);
  33  |   const CART_ID = Number(process.env.CART_ID ?? 1);
  34  |   const LIMIT = Number(process.env.LIMIT ?? 5);
  35  |   const START_DATE = process.env.START_DATE ?? '';
  36  |   const END_DATE = process.env.END_DATE ?? '';
  37  | 
  38  |   // ---------------------------------------------------------
  39  |   // Authentication
  40  |   // ---------------------------------------------------------
  41  | 
  42  |  /* test('POST - Successful login @master @sanity @api', async ({ request }) => {
  43  |     const username = process.env.USERNAME ?? '';
  44  |     const password = process.env.PASSWORD ?? '';
  45  | 
  46  |         expect(username, 'USERNAME must be configured for successful authentication').not.toBe('');
  47  |     expect(password, 'PASSWORD must be configured for successful authentication').not.toBe('');
  48  | 
  49  |     const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
  50  |       data: { username, password },
  51  |     });
  52  | 
  53  |     //api response
  54  |     console.log('Status:', response.status());
  55  |     console.log('Response:', await response.text());
  56  | 
  57  |     expect(response.status(), 'Successful authentication should return status 200').toBe(200);
  58  | 
  59  |     const responseBody = await response.json();
  60  | 
  61  |     expect(responseBody.token, 'The login response should contain a token').toEqual(expect.any(String));
  62  |     expect(responseBody.token.length, 'The authentication token should not be empty').toBeGreaterThan(0);
  63  |   });*/
  64  | //sample
  65  | test('POST - Successful login test @master @sanity @api', async ({ request }) => {
  66  |  const username = process.env.API_USERNAME ?? '';
  67  |     const password = process.env.API_PASSWORDD ?? '';
  68  | 
  69  |     console.log('API_USERNAME:', process.env.API_USERNAME);
  70  | console.log('API_PASSWORD loaded:', !!process.env.API_PASSWORD);
  71  | 
  72  |     expect(username).not.toBe('');
> 73  |     expect(password).not.toBe('');
      |                          ^ Error: expect(received).not.toBe(expected) // Object.is equality
  74  |     const payload = {
  75  |          username,
  76  |         password
  77  |     };
  78  | 
  79  |     const response = await request.post(
  80  |         `${BASE_URL}${Routes.AUTH_LOGIN}`,
  81  |         { data: payload }
  82  |     );
  83  | 
  84  |    expect(response.status(),
  85  |         'Successful authentication should return status 201'
  86  |     ).toBe(201);
  87  | 
  88  |     const responseBody = await response.json();
  89  | 
  90  |     console.log('Login Response:', responseBody);
  91  | 
  92  |     expect(responseBody.token).toEqual(expect.any(String));
  93  |     expect(responseBody.token.length).toBeGreaterThan(0);
  94  |       console.log('Login successful. Token received.');
  95  | });
  96  | //
  97  |   test('POST - Invalid login @master @regression @api', async ({ request }) => {
  98  |     const payload = RandomDataUtil.generateInvalidLoginPayload();
  99  |     const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, { data: payload });
  100 | 
  101 |     expect(response.status(), 'Invalid credentials should return status 401').toBe(401);
  102 | 
  103 |     const errorMessage = await response.text();
  104 | 
  105 |     expect(errorMessage).toBe('username or password is incorrect');
  106 |   });
  107 | 
  108 |   // ---------------------------------------------------------
  109 |   // Products - GET
  110 |   // ---------------------------------------------------------
  111 | 
  112 |   test('GET - All products @master @sanity @api', async ({ request }) => {
  113 |     const response = await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`);
  114 | 
  115 |     expect(response.status(), 'Getting all products should return status 200').toBe(200);
  116 | 
  117 |     const products = await response.json();
  118 | 
  119 |     expect(Array.isArray(products), 'The products response should be an array').toBeTruthy();
  120 |     expect(products.length, 'At least one product should be returned').toBeGreaterThan(0);
  121 | 
  122 |     for (const product of products) {
  123 |       expect(product.id).toEqual(expect.any(Number));
  124 |       expect(product.title).toEqual(expect.any(String));
  125 |       expect(product.price).toEqual(expect.any(Number));
  126 |       expect(product.category).toEqual(expect.any(String));
  127 |       expect(product.image).toEqual(expect.any(String));
  128 |     }
  129 |   });
  130 | 
  131 |   test('GET - Product by ID @master @sanity @api', async ({ request }) => {
  132 |     const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
  133 |     const response = await request.get(`${BASE_URL}${route}`);
  134 | 
  135 |     expect(response.status(), 'Getting a product by ID should return status 200').toBe(200);
  136 | 
  137 |     const product = await response.json();
  138 | 
  139 |     expect(product.id).toBe(PRODUCT_ID);
  140 |     expect(product.title).toEqual(expect.any(String));
  141 |     expect(product.price).toEqual(expect.any(Number));
  142 |     expect(product.description).toEqual(expect.any(String));
  143 |     expect(product.category).toEqual(expect.any(String));
  144 |     expect(product.image).toEqual(expect.any(String));
  145 |   });
  146 | 
  147 |   test('GET - Products with limit @master @regression @api', async ({ request }) => {
  148 |     const route = Routes.GET_PRODUCTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
  149 |     const response = await request.get(`${BASE_URL}${route}`);
  150 | 
  151 |     expect(response.status(), 'Getting products with a limit should return status 200').toBe(200);
  152 | 
  153 |     const products = await response.json();
  154 | 
  155 |     expect(Array.isArray(products), 'The limited products response should be an array').toBeTruthy();
  156 |     expect(products.length, 'The response should contain the requested number of products').toBe(LIMIT);
  157 |   });
  158 | 
  159 |   test('GET - Products sorted ascending @master @regression @api', async ({ request }) => {
  160 |     const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'asc');
  161 |     const response = await request.get(`${BASE_URL}${route}`);
  162 | 
  163 |     expect(response.status(), 'Ascending product sorting should return status 200').toBe(200);
  164 | 
  165 |     const products = await response.json();
  166 |     const productIds = products.map((product: { id: number }) => product.id);
  167 | 
  168 |     expect(productIds).toEqual([...productIds].sort((first, second) => first - second));
  169 |   });
  170 | 
  171 |   test('GET - Products sorted descending @master @regression @api', async ({ request }) => {
  172 |     const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'desc');
  173 |     const response = await request.get(`${BASE_URL}${route}`);
```
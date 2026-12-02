# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\fakestore-api.spec.ts >> FakeStore API Tests >> POST - Successful login @master @sanity @api
- Location: tests\api\fakestore-api.spec.ts:28:3

# Error details

```
Error: Successful authentication should return status 201

expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 401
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
  9   | dotenv.config();
  10  | 
  11  | test.describe('FakeStore API Tests', () => {
  12  |   // ---------------------------------------------------------
  13  |   // Configuration
  14  |   // ---------------------------------------------------------
  15  | 
  16  |   const BASE_URL = (process.env.API_BASE_URL || Routes.BASE_URL).replace(/\/$/, '');
  17  |   const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? 1);
  18  |   const USER_ID = Number(process.env.USER_ID ?? 1);
  19  |   const CART_ID = Number(process.env.CART_ID ?? 1);
  20  |   const LIMIT = Number(process.env.LIMIT ?? 5);
  21  |   const START_DATE = process.env.START_DATE ?? '';
  22  |   const END_DATE = process.env.END_DATE ?? '';
  23  | 
  24  |   // ---------------------------------------------------------
  25  |   // Authentication
  26  |   // ---------------------------------------------------------
  27  | 
  28  |   test('POST - Successful login @master @sanity @api', async ({ request }) => {
  29  |     const username = process.env.USERNAME ?? '';
  30  |     const password = process.env.PASSWORD ?? '';
  31  | 
  32  |     expect(username, 'USERNAME must be configured for successful authentication').not.toBe('');
  33  |     expect(password, 'PASSWORD must be configured for successful authentication').not.toBe('');
  34  | 
  35  |     const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
  36  |       data: { username, password },
  37  |     });
  38  | 
> 39  |     expect(response.status(), 'Successful authentication should return status 201').toBe(201);
      |                                                                                     ^ Error: Successful authentication should return status 201
  40  | 
  41  |     const responseBody = await response.json();
  42  | 
  43  |     expect(responseBody.token, 'The login response should contain a token').toEqual(expect.any(String));
  44  |     expect(responseBody.token.length, 'The authentication token should not be empty').toBeGreaterThan(0);
  45  |   });
  46  | 
  47  |   test('POST - Invalid login @master @regression @api', async ({ request }) => {
  48  |     const payload = RandomDataUtil.generateInvalidLoginPayload();
  49  |     const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, { data: payload });
  50  | 
  51  |     expect(response.status(), 'Invalid credentials should return status 401').toBe(401);
  52  | 
  53  |     const errorMessage = await response.text();
  54  | 
  55  |     expect(errorMessage).toBe('username or password is incorrect');
  56  |   });
  57  | 
  58  |   // ---------------------------------------------------------
  59  |   // Products - GET
  60  |   // ---------------------------------------------------------
  61  | 
  62  |   test('GET - All products @master @sanity @api', async ({ request }) => {
  63  |     const response = await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`);
  64  | 
  65  |     expect(response.status(), 'Getting all products should return status 200').toBe(200);
  66  | 
  67  |     const products = await response.json();
  68  | 
  69  |     expect(Array.isArray(products), 'The products response should be an array').toBeTruthy();
  70  |     expect(products.length, 'At least one product should be returned').toBeGreaterThan(0);
  71  | 
  72  |     for (const product of products) {
  73  |       expect(product.id).toEqual(expect.any(Number));
  74  |       expect(product.title).toEqual(expect.any(String));
  75  |       expect(product.price).toEqual(expect.any(Number));
  76  |       expect(product.category).toEqual(expect.any(String));
  77  |       expect(product.image).toEqual(expect.any(String));
  78  |     }
  79  |   });
  80  | 
  81  |   test('GET - Product by ID @master @sanity @api', async ({ request }) => {
  82  |     const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
  83  |     const response = await request.get(`${BASE_URL}${route}`);
  84  | 
  85  |     expect(response.status(), 'Getting a product by ID should return status 200').toBe(200);
  86  | 
  87  |     const product = await response.json();
  88  | 
  89  |     expect(product.id).toBe(PRODUCT_ID);
  90  |     expect(product.title).toEqual(expect.any(String));
  91  |     expect(product.price).toEqual(expect.any(Number));
  92  |     expect(product.description).toEqual(expect.any(String));
  93  |     expect(product.category).toEqual(expect.any(String));
  94  |     expect(product.image).toEqual(expect.any(String));
  95  |   });
  96  | 
  97  |   test('GET - Products with limit @master @regression @api', async ({ request }) => {
  98  |     const route = Routes.GET_PRODUCTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
  99  |     const response = await request.get(`${BASE_URL}${route}`);
  100 | 
  101 |     expect(response.status(), 'Getting products with a limit should return status 200').toBe(200);
  102 | 
  103 |     const products = await response.json();
  104 | 
  105 |     expect(Array.isArray(products), 'The limited products response should be an array').toBeTruthy();
  106 |     expect(products.length, 'The response should contain the requested number of products').toBe(LIMIT);
  107 |   });
  108 | 
  109 |   test('GET - Products sorted ascending @master @regression @api', async ({ request }) => {
  110 |     const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'asc');
  111 |     const response = await request.get(`${BASE_URL}${route}`);
  112 | 
  113 |     expect(response.status(), 'Ascending product sorting should return status 200').toBe(200);
  114 | 
  115 |     const products = await response.json();
  116 |     const productIds = products.map((product: { id: number }) => product.id);
  117 | 
  118 |     expect(productIds).toEqual([...productIds].sort((first, second) => first - second));
  119 |   });
  120 | 
  121 |   test('GET - Products sorted descending @master @regression @api', async ({ request }) => {
  122 |     const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'desc');
  123 |     const response = await request.get(`${BASE_URL}${route}`);
  124 | 
  125 |     expect(response.status(), 'Descending product sorting should return status 200').toBe(200);
  126 | 
  127 |     const products = await response.json();
  128 |     const productIds = products.map((product: { id: number }) => product.id);
  129 | 
  130 |     expect(productIds).toEqual([...productIds].sort((first, second) => second - first));
  131 |   });
  132 | 
  133 |   test('GET - All product categories @master @sanity @api', async ({ request }) => {
  134 |     const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CATEGORIES}`);
  135 | 
  136 |     expect(response.status(), 'Getting product categories should return status 200').toBe(200);
  137 | 
  138 |     const categories = await response.json();
  139 | 
```
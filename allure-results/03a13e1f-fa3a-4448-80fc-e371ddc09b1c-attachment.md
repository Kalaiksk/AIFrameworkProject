# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\fakestore-api.spec.ts >> FakeStore API Tests >> SCHEMA - User response @master @regression @api
- Location: tests\api\fakestore-api.spec.ts:504:3

# Error details

```
Error: User schema validation errors: [{"instancePath":"","schemaPath":"#/type","keyword":"type","params":{"type":"object"},"message":"must be object"}]

expect(received).toBeTruthy()

Received: false
```

# Test source

```ts
  415 | 
  416 |   test('GET - Carts sorted ascending @master @regression @api', async ({ request }) => {
  417 |     const route = Routes.GET_CARTS_SORTED.replace('{order}', 'asc');
  418 |     const response = await request.get(`${BASE_URL}${route}`);
  419 | 
  420 |     expect(response.status(), 'Ascending cart sorting should return status 200').toBe(200);
  421 | 
  422 |     const carts = await response.json();
  423 |     const cartIds = carts.map((cart: { id: number }) => cart.id);
  424 | 
  425 |     expect(cartIds).toEqual([...cartIds].sort((first, second) => first - second));
  426 |   });
  427 | 
  428 |   test('GET - Carts sorted descending @master @regression @api', async ({ request }) => {
  429 |     const route = Routes.GET_CARTS_SORTED.replace('{order}', 'desc');
  430 |     const response = await request.get(`${BASE_URL}${route}`);
  431 | 
  432 |     expect(response.status(), 'Descending cart sorting should return status 200').toBe(200);
  433 | 
  434 |     const carts = await response.json();
  435 |     const cartIds = carts.map((cart: { id: number }) => cart.id);
  436 | 
  437 |     expect(cartIds).toEqual([...cartIds].sort((first, second) => second - first));
  438 |   });
  439 | 
  440 |   // ---------------------------------------------------------
  441 |   // Carts - POST / PUT / DELETE
  442 |   // ---------------------------------------------------------
  443 | 
  444 |   test('POST - Create cart @master @regression @api', async ({ request }) => {
  445 |     const payload = RandomDataUtil.generateCartPayload(USER_ID);
  446 |     const response = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: payload });
  447 | 
  448 |     expect(response.status(), 'Creating a cart should return status 201').toBe(201);
  449 | 
  450 |     const createdCart = await response.json();
  451 | 
  452 |     expect(createdCart.id, 'The created cart should have an ID').toEqual(expect.any(Number));
  453 |     expect(createdCart).toEqual(expect.objectContaining(payload));
  454 | 
  455 |     const deleteRoute = Routes.DELETE_CART.replace('{id}', String(createdCart.id));
  456 |     const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
  457 | 
  458 |     expect(deleteResponse.status(), 'The created cart should be cleaned up successfully').toBe(200);
  459 |   });
  460 | 
  461 |   test('PUT - Update cart @master @regression @api', async ({ request }) => {
  462 |     const payload = RandomDataUtil.generateUpdatedCartPayload(USER_ID);
  463 |     const route = Routes.UPDATE_CART.replace('{id}', String(CART_ID));
  464 |     const response = await request.put(`${BASE_URL}${route}`, { data: payload });
  465 | 
  466 |     expect(response.status(), 'Updating a cart should return status 200').toBe(200);
  467 | 
  468 |     const updatedCart = await response.json();
  469 | 
  470 |     expect(updatedCart.id).toBe(CART_ID);
  471 |     expect(updatedCart.userId).toBe(USER_ID);
  472 |     expect(updatedCart.products[0].quantity).toBe(payload.products[0].quantity);
  473 |   });
  474 | 
  475 |   test('DELETE - Cart @master @regression @api', async ({ request }) => {
  476 |     const route = Routes.DELETE_CART.replace('{id}', String(CART_ID));
  477 |     const response = await request.delete(`${BASE_URL}${route}`);
  478 | 
  479 |     expect(response.status(), 'Deleting a cart should return status 200').toBe(200);
  480 | 
  481 |     const deletedCart = await response.json();
  482 | 
  483 |     expect(deletedCart.id).toBe(CART_ID);
  484 |   });
  485 | 
  486 |   // ---------------------------------------------------------
  487 |   // JSON Schema Validation
  488 |   // ---------------------------------------------------------
  489 | 
  490 |   test('SCHEMA - Product response @master @regression @api', async ({ request }) => {
  491 |     const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
  492 |     const response = await request.get(`${BASE_URL}${route}`);
  493 | 
  494 |     expect(response.status()).toBe(200);
  495 | 
  496 |     const product = await response.json();
  497 |     const schema = DataProvider.readJson(path.resolve(__dirname, '../../api/schemas/product_api_schema.json'));
  498 |     const validate = new Ajv().compile(schema);
  499 |     const isValid = validate(product);
  500 | 
  501 |     expect(isValid, `Product schema validation errors: ${JSON.stringify(validate.errors)}`).toBeTruthy();
  502 |   });
  503 | 
  504 |   test('SCHEMA - User response @master @regression @api', async ({ request }) => {
  505 |     const route = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
  506 |     const response = await request.get(`${BASE_URL}${route}`);
  507 | 
  508 |     expect(response.status()).toBe(200);
  509 | 
  510 |     const user = await response.json();
  511 |     const schema = DataProvider.readJson(path.resolve(__dirname, '../../api/schemas/user_api_schema.json'));
  512 |     const validate = new Ajv().compile(schema);
  513 |     const isValid = validate(user);
  514 | 
> 515 |     expect(isValid, `User schema validation errors: ${JSON.stringify(validate.errors)}`).toBeTruthy();
      |                                                                                          ^ Error: User schema validation errors: [{"instancePath":"","schemaPath":"#/type","keyword":"type","params":{"type":"object"},"message":"must be object"}]
  516 |   });
  517 | 
  518 |   test('SCHEMA - Cart response @master @regression @api', async ({ request }) => {
  519 |     const route = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
  520 |     const response = await request.get(`${BASE_URL}${route}`);
  521 | 
  522 |     expect(response.status()).toBe(200);
  523 | 
  524 |     const cart = await response.json();
  525 |     const schema = DataProvider.readJson(path.resolve(__dirname, '../../api/schemas/cart_api_schema.json'));
  526 |     const validate = new Ajv().compile(schema);
  527 |     const isValid = validate(cart);
  528 | 
  529 |     expect(isValid, `Cart schema validation errors: ${JSON.stringify(validate.errors)}`).toBeTruthy();
  530 |   });
  531 | });
  532 | 
  533 | // ---------------------------------------------------------
  534 | // Product CRUD Workflow
  535 | // ---------------------------------------------------------
  536 | 
  537 | test.describe.serial('Product CRUD Workflow', () => {
  538 |   const BASE_URL = (process.env.API_BASE_URL || Routes.BASE_URL).replace(/\/$/, '');
  539 | 
  540 |   test('POST, PUT, DELETE - Product workflow @master @regression @api', async ({ request }) => {
  541 |     const createPayload = RandomDataUtil.generateProductPayload();
  542 |     const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, {
  543 |       data: createPayload,
  544 |     });
  545 | 
  546 |     expect(createResponse.status()).toBe(201);
  547 |     const createdProduct = await createResponse.json();
  548 |     const productId = createdProduct.id;
  549 | 
  550 |     expect(productId, 'The created product must have an ID for subsequent operations').toEqual(
  551 |       expect.any(Number),
  552 |     );
  553 | 
  554 |     const updatePayload = RandomDataUtil.generateUpdatedProductPayload();
  555 |     const updateRoute = Routes.UPDATE_PRODUCT.replace('{id}', String(productId));
  556 |     const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, {
  557 |       data: updatePayload,
  558 |     });
  559 | 
  560 |     expect(updateResponse.status()).toBe(200);
  561 |     const updatedProduct = await updateResponse.json();
  562 |     expect(updatedProduct.id).toBe(productId);
  563 |     expect(updatedProduct).toEqual(expect.objectContaining(updatePayload));
  564 | 
  565 |     const deleteRoute = Routes.DELETE_PRODUCT.replace('{id}', String(productId));
  566 |     const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
  567 | 
  568 |     expect(deleteResponse.status()).toBe(200);
  569 |   });
  570 | });
  571 | 
  572 | // ---------------------------------------------------------
  573 | // User CRUD Workflow
  574 | // ---------------------------------------------------------
  575 | 
  576 | test.describe.serial('User CRUD Workflow', () => {
  577 |   const BASE_URL = (process.env.API_BASE_URL || Routes.BASE_URL).replace(/\/$/, '');
  578 | 
  579 |   test('POST, PUT, DELETE - User workflow @master @regression @api', async ({ request }) => {
  580 |     const createPayload = RandomDataUtil.generateUserPayload();
  581 |     const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, {
  582 |       data: createPayload,
  583 |     });
  584 | 
  585 |     expect(createResponse.status()).toBe(201);
  586 |     const createdUser = await createResponse.json();
  587 |     const userId = createdUser.id;
  588 | 
  589 |     expect(userId, 'The created user must have an ID for subsequent operations').toEqual(
  590 |       expect.any(Number),
  591 |     );
  592 | 
  593 |     const updatePayload = RandomDataUtil.generateUserUpdatePayload();
  594 |     const updateRoute = Routes.UPDATE_USER.replace('{id}', String(userId));
  595 |     const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, {
  596 |       data: updatePayload,
  597 |     });
  598 | 
  599 |     expect(updateResponse.status()).toBe(200);
  600 |     const updatedUser = await updateResponse.json();
  601 |     expect(updatedUser).toEqual(expect.objectContaining(updatePayload));
  602 | 
  603 |     const deleteRoute = Routes.DELETE_USER.replace('{id}', String(userId));
  604 |     const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
  605 | 
  606 |     expect(deleteResponse.status()).toBe(200);
  607 |   });
  608 | });
  609 | 
  610 | // ---------------------------------------------------------
  611 | // Cart CRUD Workflow
  612 | // ---------------------------------------------------------
  613 | 
  614 | test.describe.serial('Cart CRUD Workflow', () => {
  615 |   const BASE_URL = (process.env.API_BASE_URL || Routes.BASE_URL).replace(/\/$/, '');
```
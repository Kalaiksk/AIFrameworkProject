# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\fakestore-api.spec.ts >> FakeStore API Tests >> POST - Create user @master @regression @api
- Location: tests\api\fakestore-api.spec.ts:288:3

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 19
+ Received  +  2

- ObjectContaining {
-   "address": Object {
-     "city": "Cupertino",
-     "geolocation": Object {
-       "lat": "-52.8049",
-       "long": "-59.816",
-     },
-     "number": 113,
-     "street": "N State Street",
-     "zipcode": "91485-3609",
-   },
-   "email": "Jaiden99@yahoo.com",
-   "name": Object {
-     "firstname": "Edmond",
-     "lastname": "Russel",
-   },
-   "password": "ghFGk6uLnk",
-   "phone": "397-829-3192 x62093",
-   "username": "Trevion.Herman1",
+ Object {
+   "id": 11,
  }
```

# Test source

```ts
  197 |     const route = Routes.DELETE_PRODUCT.replace('{id}', String(PRODUCT_ID));
  198 |     const response = await request.delete(`${BASE_URL}${route}`);
  199 | 
  200 |     expect(response.status(), 'Deleting a product should return status 200').toBe(200);
  201 | 
  202 |     const deletedProduct = await response.json();
  203 | 
  204 |     expect(deletedProduct.id).toBe(PRODUCT_ID);
  205 |   });
  206 | 
  207 |   // ---------------------------------------------------------
  208 |   // Users - GET
  209 |   // ---------------------------------------------------------
  210 | 
  211 |   test('GET - All users @master @sanity @api', async ({ request }) => {
  212 |     const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);
  213 | 
  214 |     expect(response.status(), 'Getting all users should return status 200').toBe(200);
  215 | 
  216 |     const users = await response.json();
  217 | 
  218 |     expect(Array.isArray(users), 'The users response should be an array').toBeTruthy();
  219 |     expect(users.length, 'At least one user should be returned').toBeGreaterThan(0);
  220 | 
  221 |     for (const user of users) {
  222 |       expect(user.id).toEqual(expect.any(Number));
  223 |       expect(user.email).toEqual(expect.any(String));
  224 |       expect(user.username).toEqual(expect.any(String));
  225 |       expect(user.name).toEqual(expect.any(Object));
  226 |       expect(user.address).toEqual(expect.any(Object));
  227 |       expect(user.phone).toEqual(expect.any(String));
  228 |     }
  229 |   });
  230 | 
  231 |   test('GET - User by ID @master @sanity @api', async ({ request }) => {
  232 |     const route = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
  233 |     const response = await request.get(`${BASE_URL}${route}`);
  234 | 
  235 |     expect(response.status(), 'Getting a user by ID should return status 200').toBe(200);
  236 | 
  237 |     const user = await response.json();
  238 | 
  239 |     expect(user.id).toBe(USER_ID);
  240 |     expect(user.email).toEqual(expect.any(String));
  241 |     expect(user.username).toEqual(expect.any(String));
  242 |     expect(user.name.firstname).toEqual(expect.any(String));
  243 |     expect(user.name.lastname).toEqual(expect.any(String));
  244 |     expect(user.address).toEqual(expect.any(Object));
  245 |     expect(user.phone).toEqual(expect.any(String));
  246 |   });
  247 | 
  248 |   test('GET - Users with limit @master @regression @api', async ({ request }) => {
  249 |     const route = Routes.GET_USERS_WITH_LIMIT.replace('{limit}', String(LIMIT));
  250 |     const response = await request.get(`${BASE_URL}${route}`);
  251 | 
  252 |     expect(response.status(), 'Getting users with a limit should return status 200').toBe(200);
  253 | 
  254 |     const users = await response.json();
  255 | 
  256 |     expect(Array.isArray(users), 'The limited users response should be an array').toBeTruthy();
  257 |     expect(users.length, 'The response should contain the requested number of users').toBe(LIMIT);
  258 |   });
  259 | 
  260 |   test('GET - Users sorted ascending @master @regression @api', async ({ request }) => {
  261 |     const route = Routes.GET_USERS_SORTED.replace('{order}', 'asc');
  262 |     const response = await request.get(`${BASE_URL}${route}`);
  263 | 
  264 |     expect(response.status(), 'Ascending user sorting should return status 200').toBe(200);
  265 | 
  266 |     const users = await response.json();
  267 |     const userIds = users.map((user: { id: number }) => user.id);
  268 | 
  269 |     expect(userIds).toEqual([...userIds].sort((first, second) => first - second));
  270 |   });
  271 | 
  272 |   test('GET - Users sorted descending @master @regression @api', async ({ request }) => {
  273 |     const route = Routes.GET_USERS_SORTED.replace('{order}', 'desc');
  274 |     const response = await request.get(`${BASE_URL}${route}`);
  275 | 
  276 |     expect(response.status(), 'Descending user sorting should return status 200').toBe(200);
  277 | 
  278 |     const users = await response.json();
  279 |     const userIds = users.map((user: { id: number }) => user.id);
  280 | 
  281 |     expect(userIds).toEqual([...userIds].sort((first, second) => second - first));
  282 |   });
  283 | 
  284 |   // ---------------------------------------------------------
  285 |   // Users - POST / PUT / DELETE
  286 |   // ---------------------------------------------------------
  287 | 
  288 |   test('POST - Create user @master @regression @api', async ({ request }) => {
  289 |     const payload = RandomDataUtil.generateUserPayload();
  290 |     const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: payload });
  291 | 
  292 |     expect(response.status(), 'Creating a user should return status 201').toBe(201);
  293 | 
  294 |     const createdUser = await response.json();
  295 | 
  296 |     expect(createdUser.id, 'The created user should have an ID').toEqual(expect.any(Number));
> 297 |     expect(createdUser).toEqual(expect.objectContaining(payload));
      |                         ^ Error: expect(received).toEqual(expected) // deep equality
  298 | 
  299 |     const deleteRoute = Routes.DELETE_USER.replace('{id}', String(createdUser.id));
  300 |     const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
  301 | 
  302 |     expect(deleteResponse.status(), 'The created user should be cleaned up successfully').toBe(200);
  303 |   });
  304 | 
  305 |   test('PUT - Update user @master @regression @api', async ({ request }) => {
  306 |     const payload = RandomDataUtil.generateUserUpdatePayload();
  307 |     const route = Routes.UPDATE_USER.replace('{id}', String(USER_ID));
  308 |     const response = await request.put(`${BASE_URL}${route}`, { data: payload });
  309 | 
  310 |     expect(response.status(), 'Updating a user should return status 200').toBe(200);
  311 | 
  312 |     const updatedUser = await response.json();
  313 | 
  314 |     expect(updatedUser.id).toBe(USER_ID);
  315 |     expect(updatedUser).toEqual(expect.objectContaining(payload));
  316 |   });
  317 | 
  318 |   test('DELETE - User @master @regression @api', async ({ request }) => {
  319 |     const route = Routes.DELETE_USER.replace('{id}', String(USER_ID));
  320 |     const response = await request.delete(`${BASE_URL}${route}`);
  321 | 
  322 |     expect(response.status(), 'Deleting a user should return status 200').toBe(200);
  323 | 
  324 |     const deletedUser = await response.json();
  325 | 
  326 |     expect(deletedUser.id).toBe(USER_ID);
  327 |   });
  328 | 
  329 |   // ---------------------------------------------------------
  330 |   // Carts - GET
  331 |   // ---------------------------------------------------------
  332 | 
  333 |   test('GET - All carts @master @sanity @api', async ({ request }) => {
  334 |     const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CARTS}`);
  335 | 
  336 |     expect(response.status(), 'Getting all carts should return status 200').toBe(200);
  337 | 
  338 |     const carts = await response.json();
  339 | 
  340 |     expect(Array.isArray(carts), 'The carts response should be an array').toBeTruthy();
  341 |     expect(carts.length, 'At least one cart should be returned').toBeGreaterThan(0);
  342 | 
  343 |     for (const cart of carts) {
  344 |       expect(cart.id).toEqual(expect.any(Number));
  345 |       expect(cart.userId).toEqual(expect.any(Number));
  346 |       expect(cart.date).toEqual(expect.any(String));
  347 |       expect(Array.isArray(cart.products)).toBeTruthy();
  348 |     }
  349 |   });
  350 | 
  351 |   test('GET - Cart by ID @master @sanity @api', async ({ request }) => {
  352 |     const route = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
  353 |     const response = await request.get(`${BASE_URL}${route}`);
  354 | 
  355 |     expect(response.status(), 'Getting a cart by ID should return status 200').toBe(200);
  356 | 
  357 |     const cart = await response.json();
  358 | 
  359 |     expect(cart.id).toBe(CART_ID);
  360 |     expect(cart.userId).toEqual(expect.any(Number));
  361 |     expect(cart.date).toEqual(expect.any(String));
  362 |     expect(Array.isArray(cart.products)).toBeTruthy();
  363 |   });
  364 | 
  365 |   test('GET - Carts by date range @master @regression @api', async ({ request }) => {
  366 |     const route = Routes.GET_CARTS_BY_DATE_RANGE
  367 |       .replace('{startdate}', encodeURIComponent(START_DATE))
  368 |       .replace('{enddate}', encodeURIComponent(END_DATE));
  369 |     const response = await request.get(`${BASE_URL}${route}`);
  370 | 
  371 |     expect(response.status(), 'Filtering carts by date range should return status 200').toBe(200);
  372 | 
  373 |     const carts = await response.json();
  374 | 
  375 |     expect(Array.isArray(carts), 'The date-filtered carts response should be an array').toBeTruthy();
  376 | 
  377 |     const startTime = new Date(START_DATE).getTime();
  378 |     const endTime = new Date(END_DATE).getTime();
  379 | 
  380 |     for (const cart of carts) {
  381 |       const cartTime = new Date(cart.date).getTime();
  382 | 
  383 |       expect(Number.isNaN(cartTime), 'Each cart should have a valid date').toBeFalsy();
  384 |       expect(cartTime).toBeGreaterThanOrEqual(startTime);
  385 |       expect(cartTime).toBeLessThanOrEqual(endTime);
  386 |     }
  387 |   });
  388 | 
  389 |   test('GET - Carts by user ID @master @regression @api', async ({ request }) => {
  390 |     const route = Routes.GET_USER_CART.replace('{userId}', String(USER_ID));
  391 |     const response = await request.get(`${BASE_URL}${route}`);
  392 | 
  393 |     expect(response.status(), 'Getting carts for a user should return status 200').toBe(200);
  394 | 
  395 |     const carts = await response.json();
  396 | 
  397 |     expect(Array.isArray(carts), 'The user carts response should be an array').toBeTruthy();
```
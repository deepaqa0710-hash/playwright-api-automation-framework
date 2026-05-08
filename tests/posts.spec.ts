import { test, expect } from '@playwright/test';

test('Create Post API Test', async ({ request }) => {

  const response = await request.post(
    'https://jsonplaceholder.typicode.com/posts',
    {
      data: {
        title: 'Playwright API',
        body: 'Automation Testing',
        userId: 1
      }
    }
  );

  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  expect(responseBody.title)
    .toBe('Playwright API');

  console.log(responseBody);
});
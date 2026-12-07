import { test, expect } from '../../fixtures';

test.use({ baseURL: 'https://jsonplaceholder.typicode.com' });

test('API - listing posts returns a non-empty list', { tag: '@api' }, async ({ request }) => {
  const response = await request.get('/posts');
  await expect(response).toBeOK();

  const posts = await response.json();
  expect(posts.length).toBeGreaterThan(0);
});

test('API - getting one post returns the expected fields', { tag: '@api' }, async ({ request }) => {
  const response = await request.get('/posts/1');
  await expect(response).toBeOK();

  const post = await response.json();
  expect(post.id).toBe(1);
  expect(typeof post.userId).toBe('number');
  expect(typeof post.title).toBe('string');
  expect(typeof post.body).toBe('string');
});

test('API - creating a post returns 201 and echoes the data', { tag: '@api' }, async ({ request }) => {
  const newPost = { title: 'QA portfolio', body: 'Created by a Playwright API test', userId: 1 };

  const response = await request.post('/posts', { data: newPost });
  expect(response.status()).toBe(201);

  const created = await response.json();
  expect(created).toMatchObject(newPost);
  expect(typeof created.id).toBe('number');
});

test('API - getting a post that does not exist returns 404', { tag: '@api' }, async ({ request }) => {
  const response = await request.get('/posts/99999');
  expect(response.status()).toBe(404);
});

test('API - filtering by a user that does not exist returns an empty list', { tag: '@api' }, async ({ request }) => {
  const response = await request.get('/posts', { params: { userId: 9999 } });
  await expect(response).toBeOK();
  expect(await response.json()).toEqual([]);
});
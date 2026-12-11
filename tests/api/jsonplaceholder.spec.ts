import { expect, test } from '@playwright/test';

type JsonPlaceholderPost = {
  id: number;
  userId: number;
  title: string;
  body: string;
};

const apiBaseUrl = (process.env.JSONPLACEHOLDER_BASE_URL ?? 'https://jsonplaceholder.typicode.com')
  .replace(/\/+$/, '');

test.describe('JSONPlaceholder API', () => {
  test('GET /posts/1 returns a valid post', async ({ request }) => {
    const response = await request.get(`${apiBaseUrl}/posts/1`);

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const post = await response.json() as JsonPlaceholderPost;
    expect(post.id).toBe(1);
    expect(post.userId).toEqual(expect.any(Number));
    expect(post.title.trim()).not.toBe('');
    expect(post.body.trim()).not.toBe('');
  });
});

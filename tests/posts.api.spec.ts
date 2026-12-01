import { test, expect } from '@playwright/test';
import type { Comment, Post } from '../utils/types';
import { EMAIL_PATTERN } from '../utils/types';

test.describe('Posts API', () => {
  test('GET /posts returns the full list with the expected shape', async ({ request }) => {
    const response = await request.get('/posts');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const posts: Post[] = await response.json();
    expect(posts).toHaveLength(100);
    expect(Object.keys(posts[0])).toEqual(['userId', 'id', 'title', 'body']);
  });

  test('GET /posts/1 returns a single post', async ({ request }) => {
    const response = await request.get('/posts/1');

    expect(response.status()).toBe(200);
    const post: Post = await response.json();
    expect(post.id).toBe(1);
    expect(post.userId).toBe(1);
    expect(typeof post.title).toBe('string');
    expect(post.title.length).toBeGreaterThan(0);
  });

  test('GET /posts?userId=1 filters by user', async ({ request }) => {
    const response = await request.get('/posts', { params: { userId: 1 } });

    expect(response.ok()).toBeTruthy();
    const posts: Post[] = await response.json();
    expect(posts).toHaveLength(10);
    for (const post of posts) {
      expect(post.userId).toBe(1);
    }
  });

  test('GET /posts/999999 returns 404 for a post that does not exist', async ({ request }) => {
    const response = await request.get('/posts/999999');

    expect(response.status()).toBe(404);
  });

  test('POST /posts creates a post and echoes the payload with a new id', async ({ request }) => {
    const payload = { title: 'foo', body: 'bar', userId: 1 };

    const response = await request.post('/posts', { data: payload });

    expect(response.status()).toBe(201);
    expect(await response.json()).toEqual({ ...payload, id: 101 });
  });

  test('PUT /posts/1 replaces the post', async ({ request }) => {
    const payload = { id: 1, title: 'foo', body: 'bar', userId: 1 };

    const response = await request.put('/posts/1', { data: payload });

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual(payload);
  });

  test('PATCH /posts/1 updates only the fields that were sent', async ({ request }) => {
    const response = await request.patch('/posts/1', { data: { title: 'patched' } });

    expect(response.status()).toBe(200);
    const post: Post = await response.json();
    expect(post.title).toBe('patched');
    expect(post.id).toBe(1);
    expect(post.userId).toBe(1);
    expect(post.body.length).toBeGreaterThan(0);
  });

  test('DELETE /posts/1 succeeds', async ({ request }) => {
    const response = await request.delete('/posts/1');

    expect(response.status()).toBe(200);
  });

  test('GET /posts/1/comments returns the comments that belong to the post', async ({ request }) => {
    const response = await request.get('/posts/1/comments');

    expect(response.status()).toBe(200);
    const comments: Comment[] = await response.json();
    expect(comments).toHaveLength(5);
    for (const comment of comments) {
      expect(comment.postId).toBe(1);
      expect(comment.email).toMatch(EMAIL_PATTERN);
    }
  });
});

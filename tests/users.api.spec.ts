import { test, expect } from '@playwright/test';
import type { User } from '../utils/types';
import { EMAIL_PATTERN } from '../utils/types';

test.describe('Users API', () => {
  test('GET /users returns ten users with valid email addresses', async ({ request }) => {
    const response = await request.get('/users');

    expect(response.status()).toBe(200);
    const users: User[] = await response.json();
    expect(users).toHaveLength(10);
    for (const user of users) {
      expect(user.email).toMatch(EMAIL_PATTERN);
    }
  });

  test('GET /users/1 returns the full user record', async ({ request }) => {
    const response = await request.get('/users/1');

    expect(response.status()).toBe(200);
    const user: User = await response.json();
    expect(user.id).toBe(1);
    expect(user.name).toBe('Leanne Graham');
    expect(user.username).toBe('Bret');
    expect(Object.keys(user.address)).toEqual(['street', 'suite', 'city', 'zipcode', 'geo']);
    expect(Object.keys(user.company)).toEqual(['name', 'catchPhrase', 'bs']);
  });

  test('GET /users/999 returns 404 for an unknown user', async ({ request }) => {
    const response = await request.get('/users/999');

    expect(response.status()).toBe(404);
  });

  test('GET /todos filters by user and completion status', async ({ request }) => {
    const response = await request.get('/todos', { params: { userId: 1, completed: 'true' } });

    expect(response.ok()).toBeTruthy();
    const todos: { userId: number; completed: boolean }[] = await response.json();
    expect(todos.length).toBeGreaterThan(0);
    for (const todo of todos) {
      expect(todo.userId).toBe(1);
      expect(todo.completed).toBe(true);
    }
  });
});

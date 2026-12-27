// The website's "Sign in" link. Runs with Node's built-in test runner: npm test
import assert from 'node:assert/strict';
import { test } from 'node:test';

test('the app address is app.themindx.com, where Google sign-in works', async () => {
  delete process.env.NEXT_PUBLIC_APP_URL;
  const { appUrl } = await import('../lib/config.ts');
  assert.equal(appUrl, 'https://app.themindx.com/app');
});

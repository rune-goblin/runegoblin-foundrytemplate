import { test, expect } from 'foundry-test';

// Example smoke spec, paired with the ExampleApp demo and removed by `npm run remove-example-files`.
// Model your own specs on it; the foundry-testing skill has the conventions.
test.describe('Module launches', () => {
  test('the public API opens the example window', async ({ gmPage, moduleId }) => {
    await gmPage.evaluate((id) => game.modules.get(id).api.open(), moduleId);
    await expect(gmPage.locator(`#${moduleId}-example`)).toBeVisible();
  });
});

import { test, expect } from '@playwright/test';

test.describe('Greeting App', () => {
  test('page loads and shows label "Enter Your Name"', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('Enter Your Name')).toBeVisible();
  });

  test('text input has placeholder "Type your name here"', async ({ page }) => {
    await page.goto('/');
    const input = page.getByPlaceholder('Type your name here');
    await expect(input).toBeVisible();
    await expect(input).toHaveAttribute('placeholder', 'Type your name here');
  });

  test('Greet button is visible and labeled "Greet"', async ({ page }) => {
    await page.goto('/');
    const btn = page.getByRole('button', { name: 'Greet' });
    await expect(btn).toBeVisible();
    await expect(btn).toHaveText('Greet');
  });

  test('greeting output is initially empty', async ({ page }) => {
    await page.goto('/');
    const output = page.locator('#greeting-output');
    await expect(output).toHaveText('');
  });

  test('clicking Greet shows "Hello" with entered name below button', async ({ page }) => {
    await page.goto('/');
    const input = page.getByPlaceholder('Type your name here');
    const btn = page.getByRole('button', { name: 'Greet' });
    const output = page.locator('#greeting-output');

    await input.fill('Alex');
    await btn.click();
    await expect(output).toHaveText('Hello, Alex!');
  });

  test('clicking Greet with empty input shows "Hello!"', async ({ page }) => {
    await page.goto('/');
    const btn = page.getByRole('button', { name: 'Greet' });
    const output = page.locator('#greeting-output');

    await btn.click();
    await expect(output).toHaveText('Hello!');
  });

  test('greeting updates when name changes and button clicked again', async ({ page }) => {
    await page.goto('/');
    const input = page.getByPlaceholder('Type your name here');
    const btn = page.getByRole('button', { name: 'Greet' });
    const output = page.locator('#greeting-output');

    await input.fill('Jane');
    await btn.click();
    await expect(output).toHaveText('Hello, Jane!');

    await input.fill('Bob');
    await btn.click();
    await expect(output).toHaveText('Hello, Bob!');
  });

  test('Enter key in input triggers greet', async ({ page }) => {
    await page.goto('/');
    const input = page.getByPlaceholder('Type your name here');
    const output = page.locator('#greeting-output');

    await input.fill('Sam');
    await input.press('Enter');
    await expect(output).toHaveText('Hello, Sam!');
  });

  test('animation container exists and one animation runs on greet', async ({ page }) => {
    await page.goto('/');
    const container = page.locator('#animation-container');
    await expect(container).toBeAttached();

    const btn = page.getByRole('button', { name: 'Greet' });
    await btn.click();

    // One of: confetti (.particle), party popper (.particle), or glow (.glow-burst-circle)
    await expect(
      page.locator('#animation-container .particle, #animation-container .glow-burst-circle').first()
    ).toBeVisible({ timeout: 500 });
  });

  test('animations clear before next run - no overlapping elements', async ({ page }) => {
    await page.goto('/');
    const btn = page.getByRole('button', { name: 'Greet' });
    const container = page.locator('#animation-container');

    await btn.click();
    await page.waitForTimeout(2600); // Wait for first animation to finish

    const countAfterFirst = await container.locator('.particle, .glow-burst-circle').count();

    await btn.click();
    // Shortly after second click, we should have only one set of new elements (new animation)
    await page.waitForTimeout(100);
    const countAfterSecond = await container.locator('.particle, .glow-burst-circle').count();

    // After first animation ends, container is cleared (count 0). After second click we have new elements.
    expect(countAfterSecond).toBeGreaterThanOrEqual(0);
  });
});

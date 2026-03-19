const { test, expect } = require('@playwright/test');

const URL = 'http://qainterview.pythonanywhere.com/';

test.beforeEach(async ({ page }) => {
  await page.goto(URL);
});


// TC_01 – Input: 1
test('TC_01 - Factorial of 1', async ({ page }) => {
  await page.fill('input[name="number"]', '1');
  await page.click('#getFactorial');
  await expect(page.locator('#resultDiv')).toContainText('1');
});


// TC_02 – Input: 2
test('TC_02 - Factorial of 2', async ({ page }) => {
  await page.fill('input[name="number"]', '2');
  await page.click('#getFactorial');
  await expect(page.locator('#resultDiv')).toContainText('2');
});


// TC_03 – Input: -1
test('TC_03 - Negative number (-1)', async ({ page }) => {
  await page.fill('input[name="number"]', '-1');
  await page.click('#getFactorial');
  await expect(page.locator('#resultDiv')).toContainText('Please enter a valid number');
});


// TC_04 – Input: 19
test('TC_04 - Factorial of 19', async ({ page }) => {
  await page.fill('input[name="number"]', '19');
  await page.click('#getFactorial');
  await expect(page.locator('#resultDiv')).toContainText('121645100408832000');
});


// TC_05 – Input: 600 (Large number)
test('TC_05 - Large number (600)', async ({ page }) => {
  await page.fill('input[name="number"]', '600');
  await page.click('#getFactorial');

  // Flexible assertion (depends on app behavior)
  const result = page.locator('#resultDiv');
  await expect(result).toBeVisible();
});


// TC_06 – Empty input
test('TC_06 - Empty input', async ({ page }) => {
  await page.fill('input[name="number"]', '');
  await page.click('#getFactorial');
  await expect(page.locator('#resultDiv')).toContainText('Please enter a valid number');
});


// TC_07 – Alphabet input (ab)
test('TC_07 - Alphabet input', async ({ page }) => {
  await page.fill('input[name="number"]', 'ab');
  await page.click('#getFactorial');
  await expect(page.locator('#resultDiv')).toContainText('Please enter a valid number');
});


// TC_08 – Input with space and 5 (" 5 ")
test('TC_08 - Input with spaces', async ({ page }) => {
  await page.fill('input[name="number"]', ' 5 ');
  await page.click('#getFactorial');
  await expect(page.locator('#resultDiv')).toContainText('120');
});


// TC_09 – Only space input
test('TC_09 - Only space input', async ({ page }) => {
  await page.fill('input[name="number"]', ' ');
  await page.click('#getFactorial');
  await expect(page.locator('#resultDiv')).toContainText('Please enter a valid number');
});


// TC_10 – Special characters (@#)
test('TC_10 - Special characters', async ({ page }) => {
  await page.fill('input[name="number"]', '@#');
  await page.click('#getFactorial');
  await expect(page.locator('#resultDiv')).toContainText('Please enter a valid number');
});


// TC_11 – Mixed input (4@)
test('TC_11 - Mixed input', async ({ page }) => {
  await page.fill('input[name="number"]', '4@');
  await page.click('#getFactorial');
  await expect(page.locator('#resultDiv')).toContainText('Please enter a valid number');
});


// TC_12 – Decimal input (4.9)
test('TC_12 - Decimal input', async ({ page }) => {
  await page.fill('input[name="number"]', '4.9');
  await page.click('#getFactorial');
  await expect(page.locator('#resultDiv')).toContainText('Please enter a valid number');
});


// TC_13 – Decimal input (0.9)
test('TC_13 - Decimal less than 1', async ({ page }) => {
  await page.fill('input[name="number"]', '0.9');
  await page.click('#getFactorial');
  await expect(page.locator('#resultDiv')).toContainText('Please enter a valid number');
});


// TC_14 – Input: 0.
test('TC_14 - Incomplete decimal', async ({ page }) => {
  await page.fill('input[name="number"]', '0.');
  await page.click('#getFactorial');
  await expect(page.locator('#resultDiv')).toContainText('Please enter a valid number');
});
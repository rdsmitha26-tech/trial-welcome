const { test, expect } = require('@playwright/test');

// Shared helper: render the greeting page and return the text content.
// If `name` is provided, inject it as `window.NAME` before the greeting script runs.
async function getGreeting(page, name) {
  const nameScript = name ? '<script>window.NAME=' + JSON.stringify(name) + '<\/script>' : '';
  const html =
    '<!doctype html>' +
    '<html>' +
      '<head>' +
        '<meta charset="utf-8">' +
        '<title>Greeting</title>' +
      '</head>' +
      '<body>' +
        '<div id="greeting"></div>' +
        nameScript +
        '<script>' +
          'const now = new Date();' +
          'const hour = now.getHours();' +
          'let greeting;' +
          'if (hour < 12) { greeting = "Good morning"; }' +
          'else if (hour < 18) { greeting = "Good afternoon"; }' +
          'else { greeting = "Good evening"; }' +
          'const name = (window.NAME || "").toString().trim();' +
          'const output = name ? greeting + ", " + name : greeting;' +
          'document.getElementById("greeting").textContent = output;' +
        '<\/script>' +
      '</body>' +
    '</html>';

  await page.setContent(html);
  return (await page.textContent('#greeting')).trim();
}

test('shows time-based greeting', async ({ page }) => {
  const text = await getGreeting(page);
  expect(text).toMatch(/Good (morning|afternoon|evening)/);
});

test('personalized greeting includes name when provided', async ({ page }) => {
  const text = await getGreeting(page, 'Alice');
  expect(text).toMatch(/^Good (morning|afternoon|evening), Alice$/);
});

# Welcome Program

This repository contains a tiny program that prints a welcome message.

To run (PowerShell):

```powershell
node welcome.js
```

It prints a greeting based on local time. Possible outputs:

```
Good morning
```
or

```
Good afternoon
```
or

```
Good evening
```

Playwright test
 - **Install dev dependency:**

```powershell
cd "c:\Users\smitha.rd\Desktop\typescript\DAY1\trial"
npm install --save-dev @playwright/test
npx playwright install
```

 - **Run the test:**

```powershell
npm test
```

The test (`tests/welcome.spec.js`) sets a small HTML page and asserts that the displayed text matches one of the expected greetings.

Personalization (CLI)

You can pass a name to the Node script and it will append it to the greeting:

```powershell
node welcome.js Alice
# Output: Good morning, Alice  (depending on time)
```

The script accepts multi-word names as well:

```powershell
node welcome.js "Alice Bob"
# Output: Good afternoon, Alice Bob
```

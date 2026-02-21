# Playwright Project - AIAgentMCP

This is a Playwright testing framework project for automated browser testing and web automation.

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

To install dependencies, run:

```bash
npm install
```

This will install Playwright and its dependencies, including browser binaries.


## Running Tests

### Run all Mocha (POM) tests
```bash
npm test
```

### Run all Playwright tests
```bash
npm run test:playwright
```

### Run tests in UI mode (Playwright)
```bash
npm run test:ui
```

### Run tests in headed mode (Playwright, visible browser)
```bash
npm run test:headed
```

### Run tests in debug mode (Playwright)
```bash
npm run test:debug
```

### Run a specific Playwright test file
```bash
npx playwright test tests/example.spec.js
```

### Run a specific Mocha POM test file
```bash
npx mocha tests/ecommerce-login-purchase.mocha.js
```

### Run Playwright tests matching a pattern
```bash
npx playwright test -g "should have title"
```

## Code Generation

Generate test code by recording user interactions:

```bash
npm run codegen https://example.com
```

## Viewing Test Reports

After running tests, view the HTML report:

```bash
npm run report
```


## Project Structure

```
tests/
├── ecommerce-login-purchase.spec.js      # Playwright test
├── ecommerce-login-purchase.mocha.js     # Mocha/Chai POM test
├── pages/                                # Page Object Models
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js

playwright.config.js     # Playwright configuration
package.json            # Project dependencies and scripts
```

## Configuration

Edit `playwright.config.ts` to customize:
- Test directory
- Browser configurations (Chromium, Firefox, WebKit)
- Timeouts and retries
- Base URL
- Web server setup
- And more

## Documentation

For more information, visit [Playwright Documentation](https://playwright.dev/docs/intro)

## License

ISC

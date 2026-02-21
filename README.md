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

### Run all tests
```bash
npm test
```

### Run tests in UI mode
```bash
npm run test:ui
```

### Run tests in headed mode (visible browser)
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run a specific test file
```bash
npx playwright test tests/example.spec.ts
```

### Run tests matching a pattern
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
├── example.spec.ts      # Example test cases
├── ui.spec.ts           # UI interaction tests
└── ...                  # Add more test files here

playwright.config.ts     # Playwright configuration
package.json            # Project dependencies and scripts
tsconfig.json           # TypeScript configuration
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

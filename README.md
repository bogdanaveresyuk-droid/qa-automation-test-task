# QA Automation Test Task

## Project Overview

This project contains automated UI tests written with **Playwright** and **TypeScript**.

The main goal is to validate the e-commerce shopping cart and guest checkout flow on the Demo Web Shop website.

### Application Under Test

- **Website:** https://demowebshop.tricentis.com
- **Testing type:** UI Automation
- **Automation framework:** Playwright
- **Programming language:** TypeScript

## Project Architecture

The project follows a simple structure that separates test scenarios, test data, and configuration.

```text
qa-automation-test-task/
│
├── tests/
│   └── hybrid-cart.spec.ts
│
├── test-data/
│   └── checkout-data.ts
│
├── playwright.config.ts
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

### Main Components

**`tests/`**

Contains automated test specifications.

- `hybrid-cart.spec.ts` — covers the shopping cart and guest checkout scenario.

**`test-data/`**

Contains reusable functions for generating dynamic test data.

- `checkout-data.ts` — generates billing address details, payment information, and Purchase Order numbers using Faker.

**`playwright.config.ts`**

Contains Playwright configuration, including test directory, browser settings, timeouts, and reporting options.

**`package.json`**

Defines project dependencies and available npm scripts.

## Test Scenario: Hybrid Cart Checkout

The automated test covers the following workflow:

1. Navigate to Demo Web Shop.
2. Search for products using the search field.
3. Select the second product in the search results.
4. Add the selected product to the shopping cart.
5. Verify the mini-cart item count, product name, and price.
6. Navigate to the shopping cart and verify the subtotal.
7. Start guest checkout.
8. Generate and fill in dynamic billing address details.
9. Select a random shipping method.
10. Select a random payment method:
    - **Credit Card** — generate and fill in payment details.
    - **Purchase Order** — generate and fill in a random PO Number.
11. Confirm the order.
12. Verify that the order confirmation message is displayed:

   `Your order has been successfully processed!`

## Test Data Generation

Dynamic test data is generated with the `@faker-js/faker` library.

The `checkout-data.ts` module provides the following functions:

- `generateCheckoutData()` — generates customer billing details.
- `generatePaymentData()` — generates credit card details.
- `generatePONumber()` — generates a random Purchase Order number.

This approach helps avoid hardcoded customer data and makes test execution more flexible.

## Technologies and Software Versions

| Technology | Version |
|---|---|
| Node.js | 26.14.0 |
| npm | 11.21.3 |
| Playwright | 1.65.2 |
| TypeScript | 7.0.2 |
| @faker-js/faker | 10.6.0 |

## Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git

### Clone the repository

```bash
git clone https://github.com/bogdanaveresyuk-droid/qa-automation-test-task.git
```

Navigate to the project directory:

```bash
cd qa-automation-test-task
```

### Install dependencies

```bash
npm install
```

### Install Playwright browsers

```bash
npx playwright install
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test tests/hybrid-cart.spec.ts
```

Run tests in headed mode (with a visible browser):

```bash
npx playwright test --headed
```

Run tests in debug mode:

```bash
npx playwright test --debug
```

## Test Reports

After test execution, Playwright generates test results and an HTML report.

To open the HTML report:

```bash
npx playwright show-report
```

Generated test reports and execution artifacts are excluded from version control through `.gitignore`.

## Notes

- Test data is generated dynamically using Faker.
- Shipping and payment methods are selected randomly during execution.
- The test uses Playwright locators and assertions to interact with and validate UI elements.
## Test Failure Reporting and Artifacts

Playwright is configured to collect debugging artifacts when a test fails.

The following artifacts are retained for failed tests:

- **Screenshot** — captures the browser state at the time of failure.
- **Video** — records the test execution to help investigate unexpected behavior.
- **Trace** — provides detailed execution information, including test actions, locator activity, network requests, and page snapshots.

### Configuration

The following Playwright options are used:

```typescript
use: {
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
  trace: 'retain-on-failure',
},
```

### Viewing Test Reports

An HTML report is generated after test execution:

```bash
npx playwright show-report
```

To inspect a trace file:

```bash
npx playwright show-trace path/to/trace.zip
```

Test results and debugging artifacts are stored in the `test-results/` directory. HTML reports are stored in `playwright-report/`.

These artifacts help identify the root cause of test failures and simplify debugging.

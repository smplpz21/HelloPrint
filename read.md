HelloPrint Playwright E2E Tests

This repository contains end-to-end (E2E) tests for the HelloPrint checkout flow using Playwright
.
The focus is on validating critical business flows such as product selection, cart behavior, duplication, editing, and pricing consistency.

📁 Project Structure
.
├── fixtures
│ └── uiFixture.ts
├── src
│ ├── pages
│ │ ├── BasePage.ts
│ │ ├── CartPage.ts
│ │ ├── CategoryPage.ts
│ │ ├── HomePage.ts
│ │ ├── ProductCustomizationPage.ts
│ │ └── ProductPage.ts
│ ├── testData
│ │ └── checkout-data.json
│ └── utilities
│ └── helpers.ts
├── tests
│ ├── checkout.spec.ts
│ ├── checkout-duplicate-product.spec.ts
│ └── checkout-edit-product.spec.ts
├── playwright.config.ts
├── package.json
└── README.md

⚙️ Setup

1. Install dependencies
   npm install

2. Install Playwright browsers
   npx playwright install

▶️ Running Tests
Run all tests
npx playwright test

Run a specific test
npx playwright test tests/checkout.spec.ts

Run in headed mode
npx playwright test --headed

Debug mode
npx playwright test --debug

📊 Reports

After running tests, open the HTML report:

npx playwright show-report

🧪 Test Coverage
Main Flow

tests/checkout.spec.ts

Navigate to product categories

Select a product

Customize product options

Add to cart

Validate cart content

Validate prices

Extra Tests (Part 2)

tests/checkout-duplicate-product.spec.ts

Duplicate a product from cart

Validate duplicated item count

Validate duplicated SKU values

Validate duplicated price

Validate total articles price

tests/checkout-edit-product.spec.ts

Edit a product from the cart

Update SKU selections

Validate updated values

Validate recalculated prices

🏗 Architecture

This project follows the Page Object Model (POM) pattern.

Why POM?

Cleaner test files

Reusable logic

Centralized selectors

Easier maintenance

Better scalability

All page logic lives in:

src/pages/

📦 Test Data

Static test data is stored in:

src/testData/checkout-data.json

This enables:

Data-driven testing

Easier localization

Reusable configurations

Cleaner tests

🧠 Utilities

Shared helpers are located in:

src/utilities/helpers.ts

Examples:

Text normalization

Price parsing

Locale-safe utilities

✅ Best Practices Used

No hard waits (waitForTimeout)

Auto-waiting via Playwright assertions

Stable locators

Page Object Model

Business-logic validations

Index-safe element handling

Data-driven approach

🛠 Tech Stack

Playwright

TypeScript

Page Object Model (POM)

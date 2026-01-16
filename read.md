# HelloPrint Playwright E2E Tests

This repository contains end-to-end (E2E) tests for the HelloPrint website using **Playwright** and **TypeScript**. The project follows the Page Object Model (POM) pattern and is built to be **locale-aware** (e.g., EN, ES).

---

## 📁 Project Structure

```
.
├── src
│   ├── pages
│   │   ├── BasePage.ts
│   │   ├── CartPage.ts
│   │   ├── CategoryPage.ts
│   │   ├── HomePage.ts
│   │   ├── ProductCustomizationPage.ts
│   │   └── ProductPage.ts
│   ├── testData
│   │   ├── checkout-data-es.json
│   │   └── checkout-data-ie.json
│   └── utilities
│       └── helpers.ts
├── tests
│   └── e2e
│       ├── checkout.spec.ts
│       ├── checkout-edit-product.spec.ts
│       └── checkout-duplicate-product.spec.ts
├── fixtures
│   └── uiFixture.ts
├── playwright.config.ts
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Install Playwright browsers

```bash
npx playwright install
```

---

## ▶️ Running Tests

### Run tests per country / locale

This project uses Playwright **projects** to separate countries/locales.

- **Spain (ES)**

```bash
npx playwright test --project="ES"
```

- **Ireland (IE)**

```bash
npx playwright test --project="IE"
```

> These projects are defined in `playwright.config.ts` and configure baseURL, locale, and other country-specific settings.

---

### Run all tests

```bash
npx playwright test
```

### Run with UI mode

```bash
npx playwright test --ui
```

### Run a specific test

```bash
npx playwright test tests/e2e/checkout.spec.ts
```

### Run in headed mode

```bash
npx playwright test --headed
```

---

## 🌍 Locale Awareness

This project supports multiple locales (e.g., `en`, `es`).

Selectors and assertions are written to be:

- Locale-safe (using regex)
- Structure-based (not text-only)
- Resilient to translations

Test data is separated per locale:

```
src/testData/
├── checkout-data-es.json
└── checkout-data-ie.json
```

---

## 🧱 Page Object Model (POM)

Each page has its own class under `src/pages/`.

Example:

- `HomePage.ts`
- `ProductPage.ts`
- `ProductCustomizationPage.ts`
- `CartPage.ts`

This keeps:

- Tests readable
- Locators centralized
- Logic reusable

---

## 🧪 Example Test Flow

The checkout flow typically:

1. Opens homepage
2. Selects a product
3. Customizes SKU options
4. Adds to cart
5. Duplicates or edits product
6. Validates cart state
7. Validates pricing

---

## ✅ Best Practices Followed

- Role-based locators (`getByRole`)
- Regex for i18n safety
- Structural selectors (not brittle CSS)
- `expect.poll()` for async UI updates
- Page Object Model
- Reusable utilities

---

## 📊 Reports

After running tests, open the HTML report:

```bash
npx playwright show-report
```

---

## 🛠 Troubleshooting

### Timeout issues

- Check if locator is locale-safe
- Avoid hardcoded English labels
- Prefer structural selectors

### Flaky tests

- Avoid `waitForTimeout`
- Use `expect().toBeVisible()`
- Wait on UI state, not load states

---

## 📌 Notes

See `TEST-NOTES.md` for:

- CI/CD prioritization
- Coverage explanation

---

## 👤 Author

Sam Lopez - QA Engineer

---

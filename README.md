# OrangeHRM Test Automation Framework (Cypress + Cucumber + POM + BrowserStack)

An end-to-end BDD test automation framework built with **Cypress**, **JavaScript**, **Cucumber (`@badeball/cypress-cucumber-preprocessor`)**, and the **Page Object Model (POM)**. Designed for data-driven testing (Excel, CSV, JSON), rich step-level HTML reporting, and parallel cross-browser execution on **BrowserStack** via **GitHub Actions CI/CD**.

---

## Tech Stack & Key Features
* **Test Runner & Language:** Cypress (`v16+`) with JavaScript & `esbuild` bundler
* **BDD Framework:** `@badeball/cypress-cucumber-preprocessor` (`v24+`) using Gherkin `.feature` files
* **Design Pattern:** Page Object Model (POM) separating UI locators/actions from step definitions
* **Data-Driven Testing:** Supports external test data from **Excel (`.xlsx`)**, **CSV (`papaparse`)**, and **JSON** fixtures
* **Action & Data Logging:** Synchronized logging (`cy.logAction` & `cy.logTestData`) capturing step actions, masked credentials, and active data rows across the Cypress runner, CI console, and HTML reports
* **Reporting:** `multiple-cucumber-html-reporter` aggregating parallel runs with embedded failure screenshots
* **Cloud Cross-Browser & CI/CD:** Parallel execution across **Windows 10 (Chrome 128)** and **OS X Catalina (Edge 126)** on **BrowserStack**, automated via **GitHub Actions**

---

## Project Structure

```text
orangehrm_cypress_cucumber_browserstack/
├── .github/
│   └── workflows/
│       └── browserstack-ci.yml         # GitHub Actions CI/CD workflow
├── cypress/
│   ├── e2e/
│   │   ├── features/                   # Gherkin feature files (login, pim, claim)
│   │   └── step_definitions/           # Step definitions & Cucumber hooks (hooks.js)
│   ├── fixtures/                       # Data-driven Excel (.xlsx), CSV, and JSON files
│   ├── pages/                          # Page Object Model (POM) classes
│   ├── reports/                        # Generated Cucumber JSON & HTML reports (git-ignored)
│   └── support/
│       ├── commands.js                 # Custom logging commands (logAction, logTestData)
│       └── e2e.js                      # Global support & uncaught exception handling
├── browserstack.json                   # BrowserStack OS/browser matrix & parallel settings
├── cypress.config.js                   # Cypress config, esbuild, & Excel/CSV Node tasks
├── generate-report.js                  # Multiple Cucumber HTML Report generator script
├── package.json                        # Dependencies, npm scripts, & preprocessor config
├── .gitignore                          # Git exclusion rules
└── README.md                           # Project documentation
```

---

## Prerequisites
* **Node.js** `v20+` and **npm**
* **Google Chrome** (for local execution)
* **BrowserStack Account** (Username & Access Key for cloud execution)

---

## Local Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd orangehrm_cypress_cucumber_browserstack
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure local environment variables (`cypress.env.json`):**
   Create a `cypress.env.json` file in the project root:
   ```json
   {
     "adminUsername": "Admin",
     "adminPassword": "admin123",
     "invalidPassword": "wrongPassword123"
   }
   ```

---

## Running Tests Locally

* **Run the entire test suite (Headless Chrome + Auto HTML Report):**
  ```bash
  npm test
  ```

* **Run individual feature suites:**
  ```bash
  npm run test:login
  npm run test:pim
  npm run test:claim
  ```

* **Generate & view the Cucumber HTML Report manually:**
  ```bash
  npm run report:generate
  ```
  Open `cypress/reports/html-report/index.html` in any browser to inspect scenario metrics, attached step/data logs, and failure screenshots.

---

## Parallel Cross-Browser Execution (BrowserStack & GitHub Actions)

### Configured Browser/OS Matrix (`browserstack.json`)
* **Windows 10** — Chrome `128`
* **OS X Catalina** — Edge `126`

### GitHub Actions CI/CD Setup
1. Navigate to your GitHub repository → **Settings → Secrets and variables → Actions**.
2. Ensure the following repository secrets are configured:
   * `BROWSERSTACK_USERNAME`
   * `BROWSERSTACK_ACCESS_KEY`
3. Pushing or opening a Pull Request to `main` (or triggering manually via **Actions → Workflow Dispatch**) automatically:
   * Executes all `.feature` files in parallel across BrowserStack's browser/OS matrix.
   * Generates the merged Cucumber HTML dashboard (`npm run report:generate`).
   * Uploads `orangehrm-cucumber-report-<run_number>` as a downloadable artifact in the **Actions** tab.

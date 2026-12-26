# 🎭 Google Arts & Culture | Playwright Automation PoC

![Playwright](https://img.shields.io/badge/Playwright-TypeScript-2EAD33)
![BrowserStack](https://img.shields.io/badge/BrowserStack-Integrated-blue)
![CI/CD](https://img.shields.io/badge/GitHub_Actions-Nightly_Runs-2088FF)
![Status](https://img.shields.io/badge/Status-In_Progress-orange)

## 📌 Overview

A Proof of Concept (PoC) exploring the feasibility of automating
[Google Arts & Culture](https://artsandculture.google.com/)
using **Playwright and TypeScript**.

The project focuses on:

- Desktop and mobile web automation
- Handling dynamic elements and responsive navigation
- Reusable automation using Page Object Model (POM)
- Cross-browser testing with BrowserStack
- Scheduled execution using GitHub Actions
- Test reporting and debugging

## 🛠️ Tech Stack

| Component | Technology |
|-----------|------------|
| Automation | Playwright + TypeScript |
| Architecture | Page Object Model |
| Cloud Testing | BrowserStack Automate |
| CI/CD | GitHub Actions |
| Reporting | Playwright HTML Report + BrowserStack |

## 🧪 Test Coverage

Five automated smoke scenarios:

| ID | Test Scenario |
|----|---------------|
| TC01 | Homepage validation |
| TC02 | Explore / Discover navigation |
| TC03 | Artist search |
| TC04 | Artwork details |
| TC05 | Artist category and profile |

## 📂 Project Structure

```text
google-arts-playwright-poc/
├── pages/                  # Page Objects
├── helpers/                # Reusable navigation functions
├── tests/
│   └── smoke/              # Automated test scenarios
├── .github/
│   └── workflows/          # Scheduled CI execution
├── playwright.config.ts    # Local browser configuration
├── browserstack.yml        # Cloud browser configuration
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- Git
- BrowserStack account (for cloud execution)

### Installation

```bash
git clone https://github.com/shanusuresh/google-arts-playwright-poc.git
cd google-arts-playwright-poc

npm ci
npx playwright install
```

### Run Tests Locally

**All smoke tests**

```bash
npx playwright test tests/smoke
```

**Desktop Chromium**

```bash
npx playwright test tests/smoke --project=chromium
```

**Mobile Chrome emulation (Pixel 7)**

```bash
npx playwright test tests/smoke --project="Mobile Chrome"
```

**Debug tests**

```bash
npx playwright test tests/smoke --debug
```

## ☁️ BrowserStack Execution

### Browser Coverage

| Platform | Browser |
|----------|---------|
| Windows 10 | Chrome |
| Windows 11 | Firefox |
| Google Pixel 9 (Android 17) | Chrome |

> **Note:** Local Pixel 7 emulation and BrowserStack
> Pixel 9 device testing are different environments.

### Configure Credentials

Create a `.env` file in the project root:

```dotenv
BROWSERSTACK_USERNAME=your_username
BROWSERSTACK_ACCESS_KEY=your_access_key
```

**Never commit `.env` or access keys to GitHub.**

Load environment variables on macOS/Linux:

```bash
set -a
source .env
set +a
```

### Run Tests on BrowserStack

```bash
npx browserstack-node-sdk playwright test tests/smoke
```

## 📊 Reporting & CI/CD

| Execution | View Results |
|-----------|--------------|
| Local | `npx playwright show-report` |
| BrowserStack | [BrowserStack Automate](https://automate.browserstack.com/) |
| Nightly | [GitHub Actions](https://github.com/shanusuresh/google-arts-playwright-poc/actions) |

The GitHub Actions workflow supports:

- Scheduled nightly execution
- Manual execution
- BrowserStack cloud testing
- Report artifact uploads

**GitHub Secrets required:**

- `BROWSERSTACK_USERNAME`
- `BROWSERSTACK_ACCESS_KEY`

## 📈 Latest PoC Results

**BrowserStack Build:** `google-arts-poc #8`  
**Date:** 26 December 2026

| Executions | Passed | Failed | Pass Rate |
|------------|--------|--------|-----------|
| 15 | 13 | 2 | 87% |

### Known Failures

Both failures occurred on Google Pixel 9 Chrome:

- **TC02:** Explore / Discover navigation
- **TC05:** Artist category and profile

Both failed on element visibility assertions.

These failures remain under investigation.

A previous scheduled desktop Chrome run passed **5/5 tests**.

## ⚠️ Known Limitations

- Dynamic elements and responsive layouts require careful locator selection.
- Mobile navigation behaves differently across environments.
- Complex artwork interactions are not yet covered.
- Long-term stability requires additional execution evidence.

## 🗺️ Next Steps

- [ ] Investigate Pixel 9 navigation failures
- [ ] Improve mobile locator reliability
- [ ] Monitor nightly execution stability
- [ ] Extend coverage to other functional areas
- [ ] Complete the automation feasibility assessment

---

### Current Assessment

Playwright has demonstrated feasibility for core web journeys,
reusable automation, cloud execution and scheduled testing.

**Mobile navigation reliability remains an area for further investigation.**

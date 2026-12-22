# E-Commerce Application – Automation & AI Testing

## Project Overview

This project focuses on testing an e-commerce application using JavaScript and Playwright.

The project includes UI automation, API testing, negative testing, and AI chatbot testing.

The automation framework follows the Page Object Model (POM) design pattern and uses reusable functions, fixtures, and centralized test data to improve maintainability and reusability.

The project also includes an AI-powered shopping assistant that provides product recommendations and answers product-related queries based on the available product catalog.

## Tools and Technologies

| Category | Tools |
|---|---|
| Programming Language | JavaScript |
| Automation Framework | Playwright |
| Testing Type | UI Testing, API Testing, Negative Testing |
| Design Pattern | Page Object Model (POM) |
| Test Runner | Playwright Test |
| Test Reporting | Playwright HTML Report |
| Runtime Environment | Node.js |
| Code Editor | Visual Studio Code |
| Version Control | Git and GitHub |
| AI Integration | Google Gemini API |
| Backend | Node.js and Express.js |
| Environment Configuration | dotenv |

## Project Folder Structure

```text

ecommerce-ai-testing/
│
├── ai-assistant/
├── fixtures/
├── pages/
├── test-data/
├── tests/
│   ├── login/
│   ├── products/
│   ├── cart/
│   ├── checkout/
│   ├── negative/
│   └── api/
│
├── .env
├── .gitignore
├── package.json
├── playwright.config.js
└── README.md

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/munagalavenkat73-ux/ecommerce-ai-testing.git
```

### 2. Navigate to the Project Folder

```bash
cd ecommerce-ai-testing
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Install Playwright Browsers

```bash
npx playwright install
```

### 5. Configure Environment Variables

Create a `.env` file in the project root:

```env
BASE_URL=https://www.saucedemo.com
```

## Test Execution Commands

### Run All Tests

```bash
npx playwright test
```

### Run Tests in Chromium

```bash
npx playwright test --project=chromium
```

### Run a Specific Test File

```bash
npx playwright test tests/login/login.spec.js --project=chromium
```

### Run Tests in Headed Mode

```bash
npx playwright test tests/login/login.spec.js --project=chromium --headed
```

### Run a Specific Test Case

```bash
npx playwright test tests/checkout/checkout.spec.js -g "TC_CHECKOUT_011" --project=chromium --headed
```

### Open HTML Test Report

```bash
npx playwright show-report
```

## Framework Features

- **Page Object Model (POM):** Maintains page locators and actions separately from test cases.
- **Reusable Functions:** Avoids duplicate code across test cases.
- **Playwright Fixtures:** Provides reusable page objects and login setup.
- **Test Data Management:** Maintains test data in a centralized file.
- **Environment Variables:** Manages application URL through a `.env` file.
- **Assertions and Waits:** Validates application behavior using Playwright assertions and wait strategies.
- **Screenshot on Failure:** Captures screenshots when tests fail.
- **HTML Reporting:** Generates detailed test execution reports.
- **Parallel Execution:** Executes multiple tests simultaneously using Playwright workers.

## Test Coverage

The project contains 59 Playwright test cases across six modules.

| Module | Test Cases |
|---|---:|
| Login Testing | 9 |
| Product Testing | 10 |
| Cart Testing | 10 |
| Checkout Testing | 13 |
| Negative Testing | 7 |
| API Testing | 10 |
| **Total** | **59** |

### Testing Scenarios

- Login with valid and invalid credentials.
- Verify product details, prices, images, and sorting.
- Add and remove products from the shopping cart.
- Validate checkout information and order completion.
- Verify negative and edge-case scenarios.
- Validate application API responses and status codes.

## AI Shopping Assistant

The project includes an AI-powered shopping assistant developed using Node.js, Express.js, and Google Gemini API.

The assistant uses the SauceDemo product catalog to answer customer queries and recommend products.

### Key Features

- Recommends products based on customer requirements.
- Provides product names and exact prices.
- Answers questions about available products.
- Handles queries about products outside the catalog.
- Evaluates AI responses for accuracy and relevance.
- Tests instruction-following behavior.
- Validates resistance to prompt injection.
- Tests privacy and data leakage scenarios.

### AI Testing Coverage

The AI Shopping Assistant has a separate set of 20 AI testing scenarios (TC_AI_001 to TC_AI_020). These are independent of the 59 Playwright automation test cases.

### Technologies Used

- JavaScript
- Node.js
- Express.js
- Google Gemini API

## Test Reporting

Playwright HTML reporting is configured to provide a detailed overview of test execution.

The report includes:

- Total number of tests executed.
- Passed, failed, and skipped test cases.
- Test execution duration.
- Failure details and error messages.
- Screenshots captured for failed test cases.

### Screenshot Configuration

Screenshots are automatically captured when a test fails.

```javascript
screenshot: 'only-on-failure'
```

### HTML Report Command

```bash
npx playwright show-report
```

## Project Objective

The objective of this project is to demonstrate practical experience in:

- Web application automation using JavaScript and Playwright.
- Building a maintainable automation framework using POM and fixtures.
- Performing UI, API, negative, and functional testing.
- Validating AI chatbot responses for accuracy, relevance, and reliability.
- Generating execution reports and managing test results.
- Using Git and GitHub for version control.

## Author

QA Engineer | Automation Testing | AI Testing

**GitHub Repository:**  
https://github.com/munagalavenkat73-ux/ecommerce-ai-testing

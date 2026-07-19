# Automation Anywhere UI Automation Assignment

## Overview

This project automates the Automation Anywhere Community Edition application using **Playwright** and follows the **Page Object Model (POM)** design pattern.

The automation covers two end-to-end use cases:

- **Use Case 1:** Create a Task Bot and configure a Message Box action.
- **Use Case 2:** Create a Form, configure Text Box properties, build business rules, and verify rule persistence.

---

# Framework & Tools Used

- Playwright
- JavaScript
- Node.js
- Visual Studio Code
- Git & GitHub

---

# Project Structure

```
├── pages
│   ├── DashboardPage.js
│   ├── FormPage.js
│   ├── LoginPage.js
│   ├── RulesPage.js
│   └── TaskBotPage.js
│
├── tests
│   ├── taskBot.spec.js
│   └── rulesBuilder.spec.js
│
├── utils
│   └── testData.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

---

# Prerequisites

Before running the project, install the following:

- Node.js (v18 or later)
- Visual Studio Code
- Git
- Automation Anywhere Community Edition account

---

# Setup Instructions

### Clone the repository

```bash
git clone <repository-url>
```

### Navigate to the project folder

```bash
cd <repository-folder>
```

### Install dependencies

```bash
npm install
```

### Install Playwright browsers

```bash
npx playwright install
```

---


# Execution Instructions

## Test Data

Before running the tests, update `utils/testData.js` with your own Automation Anywhere Community Edition credentials.

Example:

```javascript
username: "your_email@example.com"
password: "your_password"

### Run all tests

```bash
npx playwright test
```

### Run Use Case 1

```bash
npx playwright test tests/taskBot.spec.js
```

### Run Use Case 2

```bash
npx playwright test tests/rulesBuilder.spec.js
```

### Run tests in headed mode

```bash
npx playwright test --headed
```

### View Playwright HTML Report

```bash
npx playwright show-report
```

---

# Implemented Use Cases

## Use Case 1 – Task Bot Creation

- Login to Automation Anywhere Community Edition
- Navigate to Automation
- Create a Task Bot
- Configure Message Box action
- Verify UI interactions
- Validate complete functional flow

---

## Use Case 2 – Form Builder & Rules

- Login to Automation Anywhere Community Edition
- Create a new Form
- Add two Text Box elements
- Configure Text Box properties
- Create multiple business rules
- Configure conditions and actions
- Save Rules
- Verify rules persist after reopening

---

# Assertions Implemented

### UI Assertions

- Element visibility
- Button visibility
- Text field values
- Rule visibility
- Expanded Rules
- Success messages

### Functional Assertions

- Successful login
- Task Bot creation flow
- Form creation flow
- Rule creation
- Rule persistence after save

---

# Environment / Configuration Notes

- Playwright framework with JavaScript
- Page Object Model (POM) architecture
- Chromium browser used for execution
- Tests are executed sequentially (`workers: 1`)
- Headed execution with SlowMo enabled for better visibility
- Stable internet connection is required
- Valid Automation Anywhere Community Edition credentials are required

---

# Design Pattern

This project follows the **Page Object Model (POM)** design pattern to improve:

- Code reusability
- Maintainability
- Readability
- Scalability

---

# Author
Deeksha M B
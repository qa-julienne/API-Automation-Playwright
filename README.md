````markdown
# API Automation using Playwright

A maintainable API automation framework built using **Playwright Test** for validating REST APIs and hybrid (API + UI) scenarios.

This project demonstrates API automation best practices including request validation, response assertions, and hybrid testing approaches.

---

## 🚀 Project Overview

This repository contains automated test cases written using Playwright for:

- ✅ Login API validation  
- ✅ Add To Cart API validation  
- ✅ Hybrid testing (API + UI flow validation)

---

## 🧩 Tech Stack

- Playwright Test
- JavaScript
- Node.js
- Playwright HTML Reporter

---

## 📁 Project Structure

```text
├── tests/
│   ├── TC02_Login_API.spec.js
│   ├── TC03_AddToCart_API.spec.js
│   └── TC03_AddToCart_Hybrid.spec.js
├── playwright.config.js
├── package.json
└── README.md
````

---

## 🧪 Test Cases Included

### 🔐 TC02_Login_API.spec.js

Validates:

* Successful login
* Authentication response status
* Token generation validation
* Negative login scenarios (if implemented)

---

### 🛒 TC03_AddToCart_API.spec.js

Validates:

* Add to cart via API
* Response status code validation
* Payload verification
* Cart update confirmation

---

### 🔄 TC03_AddToCart_Hybrid.spec.js

Hybrid test combining:

* API login or setup
* UI interaction for adding item to cart
* Cross-validation between API response and UI behavior

Demonstrates real-world automation approach where API calls are used for setup and UI is used for validation.

---

## 🛠️ Prerequisites

* Node.js (v18+ recommended)
* npm or yarn

---

## 📦 Installation

1. Clone the repository:

```bash
git clone https://github.com/qa-julienne/API-Automation-Playwright.git
cd API-Automation-Playwright
```

2. Install dependencies:

```bash
npm install
```

3. Install Playwright browsers:

```bash
npx playwright install
```

---

## ⚡ Running Tests

### Run all tests

```bash
npx playwright test
```

### Run a specific test file

```bash
npx playwright test tests/TC02_Login_API.spec.js
```

```bash
npx playwright test tests/TC03_AddToCart_API.spec.js
```

```bash
npx playwright test tests/TC03_AddToCart_Hybrid.spec.js
```

---

## 📊 Viewing Reports

Generate and open HTML report:

```bash
npx playwright test --reporter=html
npx playwright show-report
```

Reports are generated inside:

```
playwright-report/
```

---

## 🔧 Configuration

Modify `playwright.config.js` to adjust:

* Base URL
* Timeouts
* Retries
* Parallel execution
* Reporter configuration

---

## 🤝 Contributing

1. Fork the repository
2. Create a new branch
3. Add or update tests
4. Submit a Pull Request

---

## 📜 License

MIT License

---

🚀 Happy Testing with Playwright!


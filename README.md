# SauceDemo tests (WebdriverIO)

Automated tests for [saucedemo.com](https://www.saucedemo.com/) with WebdriverIO, Mocha, Page Object Model and CSS selectors. The tests run on Chrome and Edge in parallel and create an Allure report.

## Tests

- **UC-1 Checkout** (`test/checkout.test.js`): log in as `standard_user`, add a product to the cart (the product name is in the `product` variable), check the cart, fill in the form, finish the order and check the message "Thank you for your order!".
- **UC-2 Data driven login** (`test/login.test.js`): the `users` array is the data provider. `standard_user` must log in; `locked_out_user` must see "Epic sadface: Sorry, this user has been locked out."

## Structure

```
pages/        page objects (one per page)
test/         test files
wdio.conf.js  WebdriverIO configuration
```

## Requirements

- Node.js 22 (22.23.4+) or 24 (24.22.1+)
- Google Chrome and Microsoft Edge
- Java, only to generate the Allure report

## Run

```bash
npm install
npm test
```

## Allure report

```bash
npm run report
```

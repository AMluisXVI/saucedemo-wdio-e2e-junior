<div align="center">

<img src=".github/readme/header.svg" width="100%" alt="SauceDemo tests with WebdriverIO, minimal version"/>

![JavaScript](https://img.shields.io/badge/JavaScript-ES_modules-F7DF1E?style=flat-square&logo=javascript&logoColor=F7DF1E&labelColor=000000) ![WebdriverIO](https://img.shields.io/badge/WebdriverIO-10-EA5906?style=flat-square&logo=webdriverio&logoColor=EA5906&labelColor=000000) ![Mocha](https://img.shields.io/badge/Mocha-describe_%2F_it-8D6748?style=flat-square&logo=mocha&logoColor=8D6748&labelColor=000000) ![Browsers](https://img.shields.io/badge/Chrome_+_Edge-parallel-58a6ff?style=flat-square&labelColor=000000) ![Allure](https://img.shields.io/badge/Allure-report-bd93f9?style=flat-square&labelColor=000000)

</div>

Automated tests for [saucedemo.com](https://www.saucedemo.com/) with **WebdriverIO**, **Mocha**, the **Page Object Model** and **CSS selectors**. The tests run on **Chrome and Edge in parallel** and create an **Allure** report.

**Highlights:** 3 tests × 2 browsers = 6 runs · one page object per page · data-driven login from an array · short, commented code that is easy to follow.

> This is the **minimal version**. The full version, with Cucumber (BDD), logging and more browsers: [saucedemo-wdio-e2e](https://github.com/AMluisXVI/saucedemo-wdio-e2e).

<a id="test-cases"></a>
<img src=".github/readme/s01.svg" width="100%" alt="Test cases"/>


| Use case | Test file | What it checks |
|---|---|---|
| **UC-1** Checkout | `test/checkout.test.js` | Log in as `standard_user`, add a product to the cart (the product name is in the `product` variable), check the cart, fill in the form, finish the order and check the message **"Thank you for your order!"** |
| **UC-2** Data-driven login | `test/login.test.js` | The `users` array is the data provider: `standard_user` must reach the Products page, `locked_out_user` must see *"Epic sadface: Sorry, this user has been locked out."* |

<a id="project-structure"></a>
<img src=".github/readme/s02.svg" width="100%" alt="Project structure"/>


```
├── pages/              # page objects (one per page)
│   ├── login.page.js
│   ├── inventory.page.js
│   ├── cart.page.js
│   └── checkout.page.js
├── test/               # test files (UC-1 and UC-2)
└── wdio.conf.js        # WebdriverIO configuration: browsers, reporters
```

<a id="run-locally"></a>
<img src=".github/readme/s03.svg" width="100%" alt="Run locally"/>


**Requirements:** Node.js 22 (22.23.4+) or 24 (24.22.1+), Google Chrome and Microsoft Edge, and Java only to generate the Allure report.

```bash
npm install
npm test
```

<a id="allure-report"></a>
<img src=".github/readme/s04.svg" width="100%" alt="Allure report"/>


```bash
npm run report
```

The report is saved in `allure-report/` and shows each test for each browser.

<br>

<div align="center">

<a href="https://github.com/AMluisXVI"><img src="https://img.shields.io/badge/MORE_PROJECTS-000000?style=flat-square&logo=github&logoColor=e6edf3"/></a>
<a href="https://amluisxvi.github.io"><img src="https://img.shields.io/badge/PORTFOLIO-000000?style=flat-square&logo=googlechrome&logoColor=ffb86c"/></a>
<a href="https://www.linkedin.com/in/amluis16/"><img src="https://img.shields.io/badge/LINKEDIN-000000?style=flat-square&logo=linkedin&logoColor=58a6ff"/></a>

<br><br>
<img src=".github/readme/footer.svg" width="100%"/>

</div>

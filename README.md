<div align="center">

<img src=".github/readme/header.svg" width="100%" alt="SauceDemo BDD tests with WebdriverIO and Cucumber"/>

![JavaScript](https://img.shields.io/badge/JavaScript-ES_modules-F7DF1E?style=flat-square&logo=javascript&logoColor=F7DF1E&labelColor=000000) ![WebdriverIO](https://img.shields.io/badge/WebdriverIO-10-EA5906?style=flat-square&logo=webdriverio&logoColor=EA5906&labelColor=000000) ![Cucumber](https://img.shields.io/badge/Cucumber-BDD-23D96C?style=flat-square&logo=cucumber&logoColor=23D96C&labelColor=000000) ![Browsers](https://img.shields.io/badge/Chrome_+_Firefox_+_Edge-parallel-58a6ff?style=flat-square&labelColor=000000) ![Allure](https://img.shields.io/badge/Allure-report-bd93f9?style=flat-square&labelColor=000000)

</div>

Automated end-to-end tests for [saucedemo.com](https://www.saucedemo.com/) with **WebdriverIO** and **Cucumber (BDD)**. The scenarios are written in Gherkin (**Given / When / Then**), the locators live in **page objects** and use the site's stable **`data-test`** attributes, and every scenario runs on **Chrome, Firefox and Edge in parallel**. Results go to the terminal and to an **Allure** report, with a screenshot of any failed step.

A guide in Spanish that explains every tool and decision is in [docs/EXPLICACION.md](docs/EXPLICACION.md).

**Highlights:** 2 features · 12 scenarios × 3 browsers · positive and negative cases · data-driven `Scenario Outline` tables · assertions on text, URL, cart badge, item count and prices, each with a business-level failure message · CI on GitHub Actions for every browser.

<a id="test-cases"></a>
<img src=".github/readme/s01.svg" width="100%" alt="Test cases"/>


| Feature | Scenario | What it checks |
|---|---|---|
| **UC-1** `features/checkout.feature` | *Adding a product updates the cart badge* | Log in as `standard_user`, add **Sauce Labs Backpack**, the cart badge shows `1` |
| | *The cart shows the added product and its price* | The cart has only that product, at `$29.99` |
| | *The order overview shows the item total* | After filling in the form, the overview shows the product and `Item total: $29.99` |
| | *A customer finishes the order* | Finishing shows **"Thank you for your order!"** and the cart is empty again |
| | *Checkout form shows an error when … is missing* (outline, 3 rows) | Leaving first name, last name or postal code empty shows the exact error and the form does not move on |
| **UC-2** `features/login.feature` | *A standard user logs in* | `standard_user` reaches `/inventory.html` and the **Products** page, with no error |
| | *A locked out user is rejected* | `locked_out_user` sees *"Epic sadface: Sorry, this user has been locked out."* and stays on the login page |
| | *Login is rejected for …* (outline, 3 rows) | A wrong password, an empty username and an empty password each show the exact *"Epic sadface: …"* message and stay on the login page |

Example (`features/login.feature`):

```gherkin
Scenario Outline: Login is rejected for "<case>"
  When I log in as "<username>" with password "<password>"
  Then I should see the login error "<message>"
  And I should stay on the login page
```

<a id="project-structure"></a>
<img src=".github/readme/s02.svg" width="100%" alt="Project structure"/>


```
├── features/                   # BDD scenarios in Gherkin (Given / When / Then)
│   ├── login.feature
│   ├── checkout.feature
│   └── step-definitions/       # code behind each step, with the assertions
│       ├── login.steps.js
│       └── checkout.steps.js
├── pages/                      # page objects: one per page, all locators are [data-test="..."]
│   ├── login.page.js
│   ├── inventory.page.js
│   ├── cart.page.js
│   └── checkout.page.js
├── docs/EXPLICACION.md         # study guide (Spanish): tools, rubric criteria, demo, Q&A
├── .github/workflows/e2e.yml   # CI: lint + scenarios on Chrome, Firefox and Edge
├── config/settings.js          # every configurable value (URL, password, browsers, timeouts…), overridable by env vars
├── wdio.conf.js                # WebdriverIO configuration: browsers, Cucumber, timeouts, hooks, reporters
└── eslint.config.js            # lint rules (npm run lint)
```

<a id="run-locally"></a>
<img src=".github/readme/s03.svg" width="100%" alt="Run locally"/>


**Requirements:** Node.js 22 (22.23.4+) or 24 (24.22.1+), the browsers you want to use (Google Chrome, Mozilla Firefox, Microsoft Edge), and Java only to generate the Allure report. WebdriverIO downloads the matching drivers by itself.

```bash
npm install
npm test               # all scenarios on Chrome, Firefox and Edge in parallel
```

| Command | What it does |
|---|---|
| `npm run test:chrome` / `test:firefox` / `test:edge` | Run on one browser only |
| `npm run test:headless` | Run without opening browser windows |
| `npm run test:smoke` | Run only the scenarios tagged `@smoke` |
| `npm run lint` | Check the code with ESLint |

The same options can be combined with environment variables:

| Variable | Values | Default |
|---|---|---|
| `BROWSERS` | comma-separated list: `chrome`, `firefox`, `edge` | all three |
| `HEADLESS` | `true` / `false` | `false` |
| `TAGS` | a Cucumber tag expression, e.g. `@login and not @smoke` | all scenarios |
| `BASE_URL` | URL of the store under test | `https://www.saucedemo.com` |
| `SAUCE_PASSWORD` | password of the test users | `secret_sauce` (public, shown on the login page) |
| `WAIT_TIMEOUT` | ms to wait for an element or an assertion | `10000` |
| `STEP_TIMEOUT` | max ms per Cucumber step | `60000` |

All of them, with their defaults, live in `config/settings.js`: nothing else in the code has a URL, password or timeout written in it.

An unknown browser name stops the run at once with a clear message.

**How failures are handled:** every step waits up to 10 s for elements (`waitforTimeout`), a failed step saves a screenshot that Allure attaches to that step, and failed scenarios are not retried, so flaky behaviour shows up instead of being hidden. Undefined or duplicated steps make the run fail instead of being skipped. After each scenario the cookies and `localStorage` are cleared, so scenarios never depend on each other.

<a id="allure-report"></a>
<img src=".github/readme/s04.svg" width="100%" alt="Allure report"/>


```bash
npm run report
```

The report is saved in `allure-report/` and shows every scenario and step for each browser, with screenshots of failed steps. In CI, the raw results of each browser are uploaded as an artifact.

<br>

<div align="center">

<a href="https://github.com/AMluisXVI"><img src="https://img.shields.io/badge/MORE_PROJECTS-000000?style=flat-square&logo=github&logoColor=e6edf3"/></a>
<a href="https://amluisxvi.github.io"><img src="https://img.shields.io/badge/PORTFOLIO-000000?style=flat-square&logo=googlechrome&logoColor=ffb86c"/></a>
<a href="https://www.linkedin.com/in/amluis16/"><img src="https://img.shields.io/badge/LINKEDIN-000000?style=flat-square&logo=linkedin&logoColor=58a6ff"/></a>

<br><br>
<img src=".github/readme/footer.svg" width="100%"/>

</div>

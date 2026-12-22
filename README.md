# PlaywrightFramework

Playwright (JavaScript) UI tests for the [Locatrix automation sandbox](https://qa.tanveerhasan-b.workers.dev/lab/#home).

## Setup

Requires Node 22.18+.

```bash
npm ci
npx playwright install chromium
cp .env.example .env   # BASE_URL + synthetic test user; .env is gitignored
```

## Run

| Command                                              | What it does                                                |
| ---------------------------------------------------- | ----------------------------------------------------------- |
| `npm test`                                           | Run the suite headless (Chromium)                           |
| `npm run test:headed` / `npm run test:ui`            | Watch it run / Playwright UI mode                           |
| `npm run report`                                     | Open the Playwright HTML report                             |
| `npm run allure:generate` then `npm run allure:open` | Build and open the Allure report (Allure 3, no Java needed) |
| `npm run lint` / `npm run format`                    | ESLint (with `eslint-plugin-playwright`) / Prettier         |

## Structure

| Path                  | Purpose                                                                                            |
| --------------------- | -------------------------------------------------------------------------------------------------- |
| `pages/`              | One page object per lab section; `BasePage` opens `/lab/#<section>`                                |
| `fixtures/index.js`   | `test` extended with page-object fixtures (each opens its section), `AUTH_FILE`, `testUser()`      |
| `tests/auth.setup.js` | Logs in once and saves `localStorage` to `.auth/user.json` (gitignored)                            |
| `tests/*.spec.js`     | Forms, auth, tables, modals, native alerts, iframe & shadow DOM, upload, download, dynamic content |
| `test-data/`          | Synthetic upload file                                                                              |

## CI

`.github/workflows/playwright.yml` runs lint and tests on push to `main` and on pull requests, then uploads the HTML and Allure reports as artifacts. `BASE_URL`, `TEST_USERNAME` and `TEST_PASSWORD` can be overridden with a repository variable and secrets; otherwise synthetic defaults are used.

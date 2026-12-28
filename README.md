# SauceDemo Playwright POM Framework

JavaScript + Playwright Test framework for https://www.saucedemo.com.

## Prerequisites
- macOS
- Node.js LTS (22 recommended)
- npm
- Visual Studio Code
- Google Chrome

## Setup in VS Code
1. Extract the ZIP file.
2. In VS Code choose **File → Open Folder…** and select `saucedemo-playwright-framework`.
3. Open **Terminal → New Terminal**.
4. Confirm the project folder with `pwd`; it should end in `saucedemo-playwright-framework`.
5. Check Node and npm: `node --version` and `npm --version`.
6. Install packages: `npm install`.
7. Install the Playwright Chrome channel: `npx playwright install chrome`.

## Run tests
```bash
npm run test:chrome
```
Visible Chrome:
```bash
npm run test:headed
```
One spec:
```bash
npx playwright test tests/ui/authentication/login.spec.js --project=chrome
```
Smoke suite:
```bash
npm run test:smoke
```
HTML report:
```bash
npm run report
```

## Optional environment file
```bash
cp .env.example .env
```
The tests use the public demo credentials in `test-data/users.json`. `.env` is ignored by Git.

## Push to GitHub
Create an empty GitHub repository, then run:
```bash
git init
git add .
git commit -m "Initial SauceDemo Playwright framework"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```
The workflow in `.github/workflows/playwright.yml` runs on pushes and pull requests to `main` or `master`, and can be triggered manually from the Actions tab.

## Project structure
- `src/pages`: page objects.
- `src/components`: reusable UI components.
- `src/core/fixtures`: shared Playwright fixtures.
- `src/core/pages`: base page.
- `tests/ui`: feature-based UI tests.
- `config` and `test-data`: configuration and demo users.
- `docs`: test strategy.
- `test-results` and `playwright-report`: generated output (not committed).

## QA conventions
- Prefer stable `data-test` selectors.
- Use Playwright auto-waiting and web-first assertions; avoid fixed sleeps.
- Keep page interactions in page objects and expected outcomes in tests.
- Keep `.env`, traces, screenshots, videos and reports out of source control.
Testing Jenkins automatic webhook trigger.

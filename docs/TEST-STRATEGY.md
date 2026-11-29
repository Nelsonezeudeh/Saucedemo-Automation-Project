# Test Strategy

## Scope
UI end-to-end coverage of authentication, inventory, product details, cart, checkout, navigation and session protection.

## Test design
- Smoke: successful login, product/cart flow and completed checkout.
- Regression: negative login, sorting, product details, cart removal, checkout validation, navigation and post-logout access.
- Page Object Model: selectors and page actions live in page classes; assertions remain in specs.
- Components: shared header/cart and side menu are reusable components.
- Fixtures: one central fixture exposes page objects to tests.

## Execution
- Local: installed Google Chrome.
- CI: Google Chrome on Ubuntu GitHub-hosted runner.
- Retries: two on CI; none locally.
- Failure diagnostics: trace, screenshot and video; HTML report.

## Limitations
SauceDemo is a shared public training demo. Its state, availability and behaviour may change. Do not use real customer data. No API tests are supplied because no supported public API contract is documented. Some special demo users intentionally exhibit defects; those accounts are best suited to exploratory tests and are not used as baseline regression accounts.
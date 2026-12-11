# 10-Day Playwright TypeScript & TDD Onboarding Roadmap

> **Schedule:** 10 Working Days (80 Hours Total — 8 Hours/Day)  
> **Daily Cadence:** Cap passive reading at **90 minutes** in the morning; spend **6.5 hours** coding in VS Code and committing at every **Red**, **Green**, and **Refactor** milestone.

---

## 1. TDD Workflow & Target Architecture

In a Playwright TypeScript project, TDD means translating Acceptance Criteria into failing **API and UI specs first**, stubbing unfinished dependencies with `page.route()`, and building strongly-typed Page Objects and fixtures only to turn those specs green.

```text
  [ Sprint Ticket / Acceptance Criteria ]
                     │
                     ▼
  ┌──────────────────────────────────────────────────────┐
  │ 1. RED: Write Failing Spec (*.spec.ts)               │
  │    • Assert expected API status/schema & UI states   │
  │    • Stub unbuilt backend routes via page.route()    │
  └──────────────────┬───────────────────────────────────┘
                     │  Verify failure is meaningful
                     ▼
  ┌──────────────────────────────────────────────────────┐
  │ 2. GREEN: Implement Typed Layers                     │
  │    • fixtures/index.ts  ──► Injects POMs & APIs      │
  │    • pages/*.ts         ──► Locators & actions only  │
  │    • api/*.ts           ──► Fast test data seeding   │
  └──────────────────┬───────────────────────────────────┘
                     │  All assertions pass
                     ▼
  ┌──────────────────────────────────────────────────────┐
  │ 3. REFACTOR: Harden & Parallelize                    │
  │    • Eliminate duplication & enforce tsc --noEmit    │
  │    • Verify stability across --workers=4             │
  └──────────────────────────────────────────────────────┘
```

### Target Repository Structure

```text
playwright-ts-tdd/
├── .auth/                   # Git-ignored saved session JSONs (storageState)
├── api/                     # Typed APIRequestContext clients for seeding/cleanup
├── fixtures/                # Custom test.extend<MyFixtures>() dependency injection
├── pages/                   # Strongly-typed Page Objects & reusable components/
├── tests/                   # Domain-grouped *.spec.ts files & auth.setup.ts
├── types/                   # Strict TypeScript interfaces for API & test data
├── utils/                   # Pure helper functions & unique data factories
├── playwright.config.ts     # Projects, timeouts, retries, trace: 'on-first-retry'
└── tsconfig.json            # Configured with "strict": true
```

### Non-Negotiable Technical Standards

* **Locator Hierarchy:** Prioritize `getByRole()`, `getByLabel()`, and `getByTestId()` (set `testIdAttribute: 'data-test'` in `playwright.config.ts` for custom attributes). Reserve short, relative XPath strictly for upward or sibling table traversal.
* **Deterministic Waits:** Use web-first auto-retrying assertions (`await expect(loc).toBeVisible()`, `await expect(page).toHaveURL(/substring/)`). Register `page.waitForResponse()` *before* the triggering `.click()`, and avoid `page.waitForTimeout()` and `networkidle`.
* **Hook & State Discipline:** Default to `test.beforeEach` for per-test isolation (`beforeAll` only supports worker-scoped fixtures like `{ browser }`, never `{ page }`). Authenticate once via an `auth.setup.ts` project using `storageState`, and seed unique records via API so parallel workers never collide.

---

## 2. Practice Sandboxes

> **Tip:** Because public environments are shared globally, always append unique identifiers (timestamps or worker indices) when creating test users or records.

| Practice Sandbox | URL | Primary Sprint Focus |
| :--- | :--- | :--- |
| **UI Testing Playground** | `http://www.uitestingplayground.com/` | Auto-waiting, AJAX delays, dynamic IDs, and eliminating flaky waits. |
| **SauceDemo** | `https://www.saucedemo.com/` | Typed Page Objects, custom `data-test` attributes, and multi-user `storageState`. |
| **Restful-Booker** | `https://restful-booker.herokuapp.com/` | Contract-first API TDD (`GET`, `POST`, `PUT`, `DELETE`) and token auth typing. |
| **Thinking Tester Contact List** | `https://thinking-tester-contact-list.herokuapp.com/` | Seeding isolated test data via `APIRequestContext` before UI verification. |
| **Practice Software Testing** | `https://practicesoftwaretesting.com/` | Full-stack E2E TDD against a Swagger-documented API and buggy build variants. |

---

## 3. Week 1: TypeScript Refresh & Scalable Playwright Architecture

### Day 1: JS to TS Essentials (Local Repo)
* **Morning (4h):** Initialize project with strict TypeScript and review core syntax.
* **Afternoon (4h):** Refactor JavaScript helpers into strict TypeScript with zero `any` types.

- [ ] Initialize Playwright TS repo (`npm init playwright@latest`) and enable `"strict": true` in `tsconfig.json`.
- [ ] Review type annotations, `interface` vs. `type`, union types (`'admin' | 'viewer'`), `readonly`, and optional properties (`?`).
- [ ] Convert an existing JavaScript utility script (date formatter or credential generator) into strict TypeScript in `utils/` with zero `any` types.
- [ ] Run `npx tsc --noEmit` and resolve all compiler warnings or type errors.

### Day 2: Async & API Typing (`Restful-Booker`)
* **Morning (4h):** Study `Promise<T>`, generic helper functions, `Record<string, unknown>`, and API payload schemas.
* **Afternoon (4h):** Build a strongly-typed `APIRequestContext` client and run API validation specs.

- [ ] Practice typing `Promise<T>`, generic helper functions, and `Record<string, unknown>`.
- [ ] Define `AuthPayload`, `BookingRequest`, and `BookingResponse` interfaces in `types/booking.ts`.
- [ ] Implement `createToken()`, `createBooking()`, and `getBooking()` inside `api/BookingApi.ts`.
- [ ] Run typed API validation tests against Restful-Booker asserting HTTP status codes and response shapes.

### Day 3: Locators & Waits (`UI Testing Playground`)
* **Morning (4h):** Refresh auto-waiting mechanics, accessibility locators, `.filter()`, and network synchronization.
* **Afternoon (4h):** Solve dynamic DOM edge cases without using hard sleeps.

- [ ] Solve *Dynamic ID*, *Hidden Layers*, and *Class Attribute* challenges using `getByRole` and `getByTestId`.
- [ ] Write a short, relative XPath locator for upward/sibling traversal on the *Dynamic Table* challenge.
- [ ] Register `page.waitForResponse()` *before* clicking AJAX triggers and practice `.fill()` + `.press('Enter')`.
- [ ] Audit all Day 3 specs to confirm zero `page.waitForTimeout()` or `networkidle` calls exist.

### Day 4: Typed Page Objects (`SauceDemo`)
* **Morning (4h):** Design Page Object Models with `readonly Locator` fields and shared UI components.
* **Afternoon (4h):** Refactor UI flows into typed classes while keeping assertions inside `.spec.ts` files.

- [ ] Set `testIdAttribute: 'data-test'` in `playwright.config.ts` for SauceDemo.
- [ ] Create `pages/LoginPage.ts` and `pages/InventoryPage.ts` with `readonly Locator` fields and typed action methods.
- [ ] Extract shared UI elements into `pages/components/HeaderComponent.ts` (cart badge counts and navigation menu).
- [ ] Move all `expect()` assertions out of Page Objects and into `tests/` spec files.

### Day 5: Fixtures & Auth Reuse (`SauceDemo`)
* **Morning (4h):** Master `test.extend<MyFixtures>()` dependency injection and `storageState` persistence.
* **Afternoon (4h):** Run authenticated and logged-out specs in parallel across multiple workers.

- [ ] Implement `test.extend<MyFixtures>()` in `fixtures/index.ts` to inject Page Objects and API clients automatically.
- [ ] Create `tests/auth.setup.ts` to log in once and save cookies/localStorage to `.auth/user.json` (add `.auth/` to `.gitignore`).
- [ ] Configure `storageState` in `playwright.config.ts` and override empty state for negative login tests.
- [ ] Run the full SauceDemo suite with `npx playwright test --workers=4` and verify zero state leaks.

---

## 4. Week 2: Implementing TDD with Playwright & TypeScript

### Day 6: Classic TDD Loop (Local Repo)
* **Morning (4h):** Practice strict **Red -> Green -> Refactor** cycles on pure TypeScript logic.
* **Afternoon (4h):** Build test utilities driven completely by failing boundary specs first.

- [ ] **Red:** Write failing unit-style specs in `tests/utils/dataFactory.spec.ts` asserting uniqueness and boundary formats.
- [ ] **Green -> Refactor:** Implement the minimal test data factory to pass all specs, then refine types while keeping tests green.
- [ ] Build a login-cooldown helper using strict TDD: write failing lockout threshold specs first, implement logic, and refactor.

### Day 7: Contract-First API TDD (`Thinking Tester Contact List`)
* **Morning (4h):** Translate API contracts and status codes (`200`, `201`, `400`, `401`, `404`) into failing specs.
* **Afternoon (4h):** Implement typed API methods and cleanup fixtures to turn the suite green.

- [ ] Map expected status codes and JSON schemas for user registration and contact CRUD endpoints.
- [ ] **Red:** Write failing API specs in `tests/api/contacts.spec.ts` against stubbed `ContactApi` methods.
- [ ] **Green:** Implement `api/ContactApi.ts` using unique timestamped users and Bearer tokens until all tests pass.
- [ ] **Refactor:** Extract auth header setup and automatic post-test contact deletion into a custom fixture.

### Day 8: UI TDD & `page.route()` (`Playwright TodoMVC` / `Toolshop`)
* **Morning (4h):** Learn network interception with `page.route()` to stub unbuilt backend endpoints and error states.
* **Afternoon (4h):** Drive UI Page Object implementation from failing Acceptance Criteria specs.

- [ ] **Red:** Write failing UI specs from user story Acceptance Criteria covering both valid data rendering and `500` error banners.
- [ ] Stub unfinished backend endpoints using `page.route()` with strongly-typed TypeScript mock payloads.
- [ ] **Green:** Implement POM locators and actions until both `200` and `500` mocked UI flows pass deterministically.
- [ ] **Refactor:** Extract reusable typed route interceptors into `utils/mockHelpers.ts` and re-verify green runs.

### Day 9: Full-Stack TDD Capstone (`Practice Software Testing`)
* **Morning (4h):** Audit a multi-story feature (Auth + Role-Based CRUD) and write 8–10 failing specs first.
* **Afternoon (4h):** Implement Page Objects, fixtures, and API seeders to bring all specs to Green and refactor.

- [ ] **Red:** Write 8–10 failing E2E and API specs covering Happy Path, Negative, and Boundary scenarios.
- [ ] Verify every Red failure fails for a meaningful reason (missing UI state or endpoint, not syntax/import errors).
- [ ] **Green:** Seed prerequisite records via API and implement typed Page Object workflows until all capstone specs pass.
- [ ] **Refactor:** Remove duplicated steps and verify `npx tsc --noEmit` and `npx playwright test` pass 100%.

### Day 10: CI Gates & Trace Review (`Practice Software Testing`)
* **Morning (4h):** Harden `playwright.config.ts` for CI pipelines and add pre-test static checks.
* **Afternoon (4h):** Diagnose failure traces in Trace Viewer and validate multi-worker stability.

- [ ] Configure `forbidOnly: !!process.env.CI`, `retries: process.env.CI ? 2 : 0`, and `trace: 'on-first-retry'` in `playwright.config.ts`.
- [ ] Chain `npx tsc --noEmit` and ESLint checks before test execution inside `package.json` scripts.
- [ ] Deliberately inject a broken selector or race condition, capture the failure trace zip, and inspect DOM/network snapshots in Trace Viewer (`npx playwright show-trace`).
- [ ] Fix the injected defect and verify zero flakiness via `npx playwright test --workers=4 --repeat-each=2`.

---

## 5. Day-1 Project Ticket Routine

When you join the project and pick up your first Jira ticket, follow this four-step cadence:

1. **Write the spec skeleton first (Red):** Open a `.spec.ts` file and translate every Acceptance Criterion (Happy Path, Negative, Boundary) into `test()` blocks and `expect()` assertions before creating Page Object methods.
2. **Verify meaningful failures:** Run `npx playwright test` while Page Object methods are still stubs to confirm tests fail because the expected UI or API behavior is missing—not due to broken imports or syntax errors.
3. **Mock unfinished dependencies:** If frontend and backend work run in parallel, stub pending endpoints with `page.route()` using your TypeScript interfaces so your E2E specs are ready to switch to live endpoints immediately upon integration.
4. **Refactor only on Green:** Resist abstracting helpers while tests are failing. Get every assertion passing first, then extract duplicated selectors or setup into fixtures and re-run the suite across parallel workers.
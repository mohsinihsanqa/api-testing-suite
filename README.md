# api-testing-suite

A REST API test suite built with **Playwright's `APIRequestContext`** and **TypeScript**. No browser is launched, so it runs fast. It targets [JSONPlaceholder](https://jsonplaceholder.typicode.com), a free public fake REST API.

## What it covers

- **Posts:** list and shape of the response, single resource, query filtering, 404 for a missing resource, and create, replace (PUT), update (PATCH) and delete, plus nested comments.
- **Users:** list size, email format on every record, full record fields, 404 for an unknown user, and filtering `/todos` by user and completion status.

13 tests, each checking status code, headers where relevant, and the response body.

## Run it

```bash
npm install
npm test            # runs every test, no browser download needed
npm run report      # open the HTML report
npm run typecheck
```

Point the suite at another environment with an environment variable:

```bash
API_BASE_URL=https://staging.example.com npm test
```

A GitHub Actions workflow type-checks and runs the suite on every push and pull request, and once a week on a schedule.

## Notes

JSONPlaceholder fakes writes: POST, PUT, PATCH and DELETE return realistic responses but do not change any stored data, so the tests are safe to repeat. This is a practice project showing how an API suite is structured; it is not based on any client's code.

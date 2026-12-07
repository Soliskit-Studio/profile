# Portfolio behavior tests

These Chromium tests cover page loading and local assets, section navigation and the public email link, and light/dark theme selection and persistence. They do not compare resume wording, check external services, send email, or use visual snapshots.

Run the tests:

```sh
npm ci
npx playwright install --with-deps chromium
npm test
```

Playwright starts and stops the local server (`npm start`, which serves `public/`) on `127.0.0.1:4000`. That port must be free. One worker runs with no automatic retries. Failure traces and screenshots are saved under `test-results/` and ignored by Git.

GitHub Actions runs these tests on every build. The Build workflow installs Chromium, then runs `npm test`.

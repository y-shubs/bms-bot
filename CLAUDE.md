# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
yarn install   # install dependencies
yarn start     # run the bot (node index.js)
```

There are no tests or linting configured.

## Architecture

This is a single-file Node.js Selenium automation bot (`index.js`) that polls BookMyShow for available movie tickets and sends a Gmail alert when seats are found.

**Runtime flow:**
1. Reads `config.json` at startup (must exist; modelled on `config.example.json`)
2. Launches a Chrome browser via `selenium-webdriver` + `chromedriver`
3. Navigates BookMyShow: city → movie → language/format → theatre search → showtime matching
4. Filters seats by row range, counts available seats; if enough seats exist, takes a screenshot (`out.png`) and sends an email via `gmail-send`
5. After each run (success or failure), recurses via `setTimeout(example, 10000)` — the bot loops indefinitely

**Config fields** (`config.json`):
- `location`, `type`, `name`, `lang`, `format` — match BookMyShow URL/filter values exactly (no punctuation in theatre names)
- `theatres[0]` — only the first theatre is used
- `timerange.start` / `timerange.end` — 24-hour strings e.g. `"1700"`, `"2030"`
- `rows.start` / `rows.end` — seat row numbers (numeric strings) to consider
- `people` — number of seats required (string)
- `sendEmail.user` / `sendEmail.pass` — Gmail credentials

**`chromedriver` requirement:** the `chromedriver` npm package is installed but the README also references placing the binary in the project root. Ensure the version matches the installed Chrome browser.

## Known Issues / Future Work (from scratch.md)

- The auto-booking flow (seat selection → payment) is commented out in `index.js`; only the alert email is implemented
- `scratch.md` documents the CSS/element selectors needed to complete the payment flow (card, UPI, contact details)
- Notes suggest migrating from Selenium to Puppeteer for headless support and better reliability
- A more generic scraper model with externalized CSS/XPath selectors in config is planned

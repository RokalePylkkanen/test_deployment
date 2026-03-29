# AT00BY10 test repository

This repository contains unit tests, GitHub Actions CI, and Coveralls coverage reporting for the library under test.

## Tested files

- `src/castArray.js`
- `src/defaultTo.js`
- `src/eq.js`
- `src/endsWith.js`
- `src/chunk.js`
- `src/drop.js`

## Not tested

Everything else under `src/`, especially files that were left outside this first-pass scope. The `.internal` directory is intentionally excluded from coverage and from direct tests.

## Commands

```bash
npm install
npm test
npm run coverage
```

## Coveralls badge

Add the badge after Coveralls has seen your repository once:

```md
[![Coverage Status](https://coveralls.io/repos/github/YOUR-USERNAME/YOUR-REPO/badge.svg?branch=main)](https://coveralls.io/github/YOUR-USERNAME/YOUR-REPO?branch=main)
```

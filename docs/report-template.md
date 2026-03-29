# Testing report: AT00BY10

## 1. Repository and environment

- GitHub repository: 
- Node.js version used locally: 
- CI platform: GitHub Actions
- Coverage service: Coveralls

## 2. Approach

I used Node.js built-in test runner (`node --test`) and `c8` for coverage reporting. I selected a limited set of public source files and excluded `src/.internal/` from direct testing and coverage calculations.

### Tested files

- `src/castArray.js`
- `src/defaultTo.js`
- `src/eq.js`
- `src/endsWith.js`
- `src/chunk.js`
- `src/drop.js`

### Files not tested

List all other files here.

## 3. Test cases implemented

Briefly describe what each test file covers.

### castArray
- array input
- primitive input
- no-argument behavior

### defaultTo
- defined values
- null and undefined fallback
- observed NaN behavior

### eq
- primitive equality
- object reference inequality
- NaN equality

### endsWith
- basic success/failure cases
- custom position
- invalid position handling

### chunk
- even chunking
- uneven final chunk
- invalid input and invalid size

### drop
- default drop count
- explicit drop count
- negative drop count

## 4. CI and Coveralls configuration

### GitHub Actions
Explain that the workflow runs on push and pull_request. Mention that it uses:
- `actions/checkout`
- `actions/setup-node`
- `npm ci`
- `npm run coverage`
- `coverallsapp/github-action`

### Coveralls
Explain how you connected the repository in Coveralls and verified that `coverage/lcov.info` was uploaded.

## 5. Results

- Local test result: 
- CI result: 
- Coverage result: 

Add screenshots here:
1. GitHub Actions successful workflow
2. GitHub test result / workflow log
3. GitHub issues
4. Coveralls report or public link

## 6. Issues found

### Issue 1
Title:
Summary:
How to reproduce:
Expected result:
Actual result:
GitHub issue link:

### Issue 2
Title:
Summary:
How to reproduce:
Expected result:
Actual result:
GitHub issue link:

## 7. Production readiness assessment

My conclusion is that the library is **not fully ready for production** yet. The repository originally contained no automated tests or CI configuration, and my testing covered only a selected subset of the public API. However, the added tests and CI pipeline improve confidence in the tested files and make future regression testing easier.

## 8. Limitations

- Only part of the public API was tested.
- `.internal` was excluded as required.
- Some files may still contain bugs outside the tested scope.

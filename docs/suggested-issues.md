# Suggested GitHub issues for AT00BY10

## 1. compact returns incorrect array because result index starts at -1

Suggested title:
`compact stores the first truthy value at index -1`

Suggested body:
- File: `src/compact.js`
- Problem: `resIndex` starts from `-1`, so the first truthy value is assigned to `result[-1]` instead of `result[0]`.
- Impact: returned array content is wrong or incomplete.
- Reproduction idea:
  ```js
  compact([0, 1, false, 2])
  ```
- Expected:
  `[1, 2]`
- Actual:
  incorrect array contents because the first stored item uses index `-1`

## 2. clamp clamps toward the wrong bound

Suggested title:
`clamp uses the upper bound when number is below the range`

Suggested body:
- File: `src/clamp.js`
- Problem: the comparisons appear reversed.
- Reproduction idea:
  ```js
  clamp(3, 5, 10)
  ```
- Expected:
  `5`
- Actual:
  `10`

## 3. defaultTo documentation mentions NaN, implementation does not

Suggested title:
`defaultTo documentation and implementation disagree for NaN values`

Suggested body:
- File: `src/defaultTo.js`
- Problem: docstring says `NaN` should return the default value, but implementation only checks `null` and `undefined`.
- Reproduction idea:
  ```js
  defaultTo(NaN, 10)
  ```
- Expected:
  `10` if documentation is correct
- Actual:
  `NaN`

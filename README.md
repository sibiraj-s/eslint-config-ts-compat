# eslint-config-ts-compat

![Tests](https://github.com/sibiraj-s/eslint-config-ts-compat/workflows/Tests/badge.svg)
![License](https://badgen.net/github/license/sibiraj-s/eslint-config-ts-compat)

> Turns off all rules that conflicts with typescript-eslint

### Installation

```bash
npm i -D eslint-config-ts-compat
# or
yarn add --dev eslint-config-ts-compat
```

### Usage

```js
import { defineConfig } from 'eslint/config';
import pegasus from 'eslint-config-pegasus';
import tscompat from 'eslint-config-ts-compat';
import tseslint from 'typescript-eslint';

export default defineConfig(
  pegasus, // or your config
  tscompat,
  tseslint.configs.recommended,
);
```

### Disabled rules

- [brace-style](https://eslint.org/docs/rules/brace-style)
- [camelcase](https://eslint.org/docs/rules/camelcase)
- [class-methods-use-this](https://eslint.org/docs/rules/class-methods-use-this)
- [comma-dangle](https://eslint.org/docs/rules/comma-dangle)
- [comma-spacing](https://eslint.org/docs/rules/comma-spacing)
- [consistent-return](https://eslint.org/docs/rules/consistent-return)
- [default-param-last](https://eslint.org/docs/rules/default-param-last)
- [dot-notation](https://eslint.org/docs/rules/dot-notation)
- [func-call-spacing](https://eslint.org/docs/rules/func-call-spacing)
- [indent](https://eslint.org/docs/rules/indent)
- [init-declarations](https://eslint.org/docs/rules/init-declarations)
- [key-spacing](https://eslint.org/docs/rules/key-spacing)
- [keyword-spacing](https://eslint.org/docs/rules/keyword-spacing)
- [lines-around-comment](https://eslint.org/docs/rules/lines-around-comment)
- [lines-between-class-members](https://eslint.org/docs/rules/lines-between-class-members)
- [max-params](https://eslint.org/docs/rules/max-params)
- [no-array-constructor](https://eslint.org/docs/rules/no-array-constructor)
- [no-dupe-class-members](https://eslint.org/docs/rules/no-dupe-class-members)
- [no-empty-function](https://eslint.org/docs/rules/no-empty-function)
- [no-extra-parens](https://eslint.org/docs/rules/no-extra-parens)
- [no-extra-semi](https://eslint.org/docs/rules/no-extra-semi)
- [no-implied-eval](https://eslint.org/docs/rules/no-implied-eval)
- [no-invalid-this](https://eslint.org/docs/rules/no-invalid-this)
- [no-magic-numbers](https://eslint.org/docs/rules/no-magic-numbers)
- [no-redeclare](https://eslint.org/docs/rules/no-redeclare)
- [no-return-await](https://eslint.org/docs/rules/no-return-await)
- [no-shadow](https://eslint.org/docs/rules/no-shadow)
- [no-throw-literal](https://eslint.org/docs/rules/no-throw-literal)
- [no-undef](https://eslint.org/docs/rules/no-undef)
- [no-unused-expressions](https://eslint.org/docs/rules/no-unused-expressions)
- [no-unused-private-class-members](https://eslint.org/docs/rules/no-unused-private-class-members)
- [no-unused-vars](https://eslint.org/docs/rules/no-unused-vars)
- [no-use-before-define](https://eslint.org/docs/rules/no-use-before-define)
- [no-useless-constructor](https://eslint.org/docs/rules/no-useless-constructor)
- [object-curly-spacing](https://eslint.org/docs/rules/object-curly-spacing)
- [padding-line-between-statements](https://eslint.org/docs/rules/padding-line-between-statements)
- [prefer-destructuring](https://eslint.org/docs/rules/prefer-destructuring)
- [prefer-promise-reject-errors](https://eslint.org/docs/rules/prefer-promise-reject-errors)
- [quotes](https://eslint.org/docs/rules/quotes)
- [require-await](https://eslint.org/docs/rules/require-await)
- [semi](https://eslint.org/docs/rules/semi)
- [space-before-blocks](https://eslint.org/docs/rules/space-before-blocks)
- [space-before-function-paren](https://eslint.org/docs/rules/space-before-function-paren)
- [space-infix-ops](https://eslint.org/docs/rules/space-infix-ops)

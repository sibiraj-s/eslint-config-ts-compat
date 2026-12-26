import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { builtinRules } from 'eslint/use-at-your-own-risk';
import tseslint from 'typescript-eslint';

import tscompat from '../index.js';

// Core rules we turn off even though typescript-eslint has no extension rule for them.
const EXTRAS = new Set([
  // replaced by @typescript-eslint/naming-convention
  'camelcase',
  // replaced by @typescript-eslint/return-await
  'no-return-await',
  // handled by the TypeScript compiler
  'no-undef',

  // formatting rules, extension rules moved to ESLint Stylistic
  'brace-style',
  'comma-dangle',
  'comma-spacing',
  'func-call-spacing',
  'indent',
  'key-spacing',
  'keyword-spacing',
  'lines-around-comment',
  'lines-between-class-members',
  'no-extra-parens',
  'no-extra-semi',
  'object-curly-spacing',
  'padding-line-between-statements',
  'quotes',
  'semi',
  'space-before-blocks',
  'space-before-function-paren',
  'space-infix-ops',
]);

const disabled = Object.keys(tscompat.rules);

// base rule name -> whether the typescript-eslint extension rule is deprecated
const extensions = new Map();
for (const [name, rule] of Object.entries(tseslint.plugin.rules)) {
  const base = rule.meta.docs?.extendsBaseRule;
  if (base) {
    extensions.set(base === true ? name : base, Boolean(rule.meta.deprecated));
  }
}

test('every rule is turned off', () => {
  for (const [name, level] of Object.entries(tscompat.rules)) {
    assert.equal(level, 'off', name);
  }
});

test('turns off the base rule of every active typescript-eslint extension rule', () => {
  const missing = [...extensions]
    .filter(([base, deprecated]) => !deprecated && !disabled.includes(base))
    .map(([base]) => base);
  assert.deepEqual(missing, []);
});

test('does not turn off base rules whose extension rule is deprecated', () => {
  const stale = disabled.filter((name) => extensions.get(name) === true);
  assert.deepEqual(stale, []);
});

test('only turns off extension base rules and known extras', () => {
  const unknown = disabled.filter(
    (name) => !extensions.has(name) && !EXTRAS.has(name),
  );
  assert.deepEqual(unknown, []);
});

test('every rule still exists in ESLint core', () => {
  const removed = disabled.filter((name) => !builtinRules.has(name));
  assert.deepEqual(removed, []);
});

test('rules are sorted alphabetically', () => {
  assert.deepEqual(disabled, [...disabled].sort());
});

test('README lists exactly the disabled rules', () => {
  const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  const listed = [
    ...readme.matchAll(
      /^- \[(.+?)\]\(https:\/\/eslint\.org\/docs\/rules\/\1\)$/gm,
    ),
  ].map((m) => m[1]);
  assert.deepEqual(listed, disabled);
});

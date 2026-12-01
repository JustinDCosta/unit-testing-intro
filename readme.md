# Unit Testing Intro

[![CI](https://github.com/JustinDCosta/unit-testing-intro/actions/workflows/ci.yml/badge.svg)](https://github.com/JustinDCosta/unit-testing-intro/actions/workflows/ci.yml)

## Project Structure

```
├── src/
│   ├── index.ts                  # sayHello function
│   ├── users.ts                  # User functions
│   ├── posts.ts                  # Post functions
│   └── assets/
│       └── error-messages.ts     # centralised error strings
├── tests/
│   ├── index.test.ts             # sayHello test suite
│   ├── users.test.ts             # users test suite
│   └── posts.test.ts             # posts test suite
├── .github/
│   └── workflows/
│       └── ci.yml                # GitHub Actions : runs tests on every push
├── tsconfig.json
└── package.json
```

---

## Part 1 : `sayHello` and core matchers

### What is already implemented

`src/index.ts` exports a `sayHello(name)` function that:

- Returns `"Hello BOB"` when called with `"Bob"`
- Throws `ERROR_MESSAGES.stringError` for any non-string input

`src/assets/error-messages.ts` centralises error strings so tests and source stay in sync:

```js
export const ERROR_MESSAGES = {
  stringError: "gimme a string maaaan !!!",
};
```

### Running the existing tests

```bash
npm install
npm test -- --run
npm run typecheck
```

### `it.each` : parametrised throw tests

Instead of writing one `it` block per invalid input, `it.each` runs the same assertion for every row:

```js
it.each([
  [12, "a number"],
  [true, "a boolean"],
  [null, "null"],
  [undefined, "undefined"],
  [{ name: "Bob" }, "an object"],
  [[1, 2, 3], "an array"],
])("throws when passed %s (%s)", (input) => {
  expect(() => sayHello(input)).toThrow(ERROR_MESSAGES.stringError);
});
```

Each row produces a **separate named test** in the output. `%s` is replaced with the actual value.

---

## Part 2 : New matchers : Users & Posts

This part introduces richer matchers by adding two new modules: `src/users.ts` and `src/posts.ts`.
The tests are written first : all failing. You implement one function at a time.

### Setup

Create the following stub files (they already exist in the `intro/` reference folder):

**`src/users.ts`**

```js
let nextId = 1;

export function createUser({
  name,
  email,
  address = {},
  skills = [],
  avatar = null,
} = {}) {
  // TODO
}
export function formatUser(user) {
  /* TODO */
}
export function addSkill(user, skill) {
  /* TODO */
}
export function findUserByEmail(users, email) {
  /* TODO */
}
export function filterUsersByCountry(users, country) {
  /* TODO */
}
```

**`src/posts.ts`**

```js
let nextId = 1;

export function createPost({ title, body, authorId, tags = [] } = {}) {
  /* TODO */
}
export function getPostsByAuthor(posts, authorId) {
  /* TODO */
}
export function countPostsByAuthor(posts, authorId) {
  /* TODO */
}
```

Run `npm test` : you should see **17 failing tests**. That is correct. This is the RED phase.

---

### Cycle 1 · `createUser` · `toEqual` + `toHaveProperty`

`toEqual` checks **deep equality** : every key and nested value must match exactly.
`toHaveProperty("address.city", "Paris")` reaches into nested objects with dot-notation.

```js
export function createUser({
  name,
  email,
  address = {},
  skills = [],
  avatar = null,
} = {}) {
  return {
    id: nextId++,
    name,
    email,
    address: {
      city: address.city ?? null,
      country: address.country ?? null,
    },
    skills: [...skills],
    avatar,
  };
}
```

---

### Cycle 2 · `formatUser` · `toMatchObject` + `toBeUndefined`

`toMatchObject` is a **partial** check : the object only needs to contain the specified keys.
`toBeUndefined()` confirms a field is completely absent from the result.

```js
export function formatUser(user) {
  return { id: user.id, name: user.name, email: user.email };
}
```

---

### Cycle 3 · `addSkill` · `toContain` + `toHaveLength`

`toContain` checks a **primitive** exists in an array.
`toHaveLength(n)` checks the array has exactly `n` elements.
Spread (`...`) is required : mutating the original user would fail the immutability test.

```js
export function addSkill(user, skill) {
  return { ...user, skills: [...user.skills, skill] };
}
```

---

### Cycle 4 · `findUserByEmail` · `toMatchObject` + `toBeNull`

`toBeNull()` asserts the value is strictly `null` : not `undefined`, not `false`.
`.find()` returns `undefined` when nothing matches; `?? null` converts it.

```js
export function findUserByEmail(users, email) {
  return users.find((u) => u.email === email) ?? null;
}
```

---

### Cycle 5 · `filterUsersByCountry` · `toHaveLength` + `toContainEqual`

`toContainEqual` checks an array contains an object that **deeply equals** the matcher.
`expect.objectContaining({ name: "Alice" })` is an asymmetric matcher : the object just needs at least that key.

```js
export function filterUsersByCountry(users, country) {
  return users.filter((u) => u.address?.country === country);
}
```

---

### Cycle 6 · `createPost` · `toMatchObject` + `toBeDefined` + `toContain` + `toHaveLength`

`toBeDefined()` passes as long as the value is not `undefined` : used here for `createdAt`.
`toMatchObject` is preferred over `toEqual` when you don't want to assert the exact `id` or timestamp.

```js
let nextId = 1;

export function createPost({ title, body, authorId, tags = [] } = {}) {
  return {
    id: nextId++,
    title,
    body,
    authorId,
    tags: [...tags],
    createdAt: new Date().toISOString(),
  };
}
```

---

### Cycle 7 · `getPostsByAuthor` · `toHaveLength` + `toContainEqual`

```js
export function getPostsByAuthor(posts, authorId) {
  return posts.filter((p) => p.authorId === authorId);
}
```

---

### Cycle 8 · `countPostsByAuthor` · `toBeGreaterThan`

`toBeGreaterThan(n)` asserts a number is above `n` : useful for range checks without caring about the exact value.

```js
export function countPostsByAuthor(posts, authorId) {
  return posts.filter((p) => p.authorId === authorId).length;
}
```

After this cycle `npm test` should show **all tests green**.

---

## Matcher reference

| Matcher                      | Used in                                       |
| ---------------------------- | --------------------------------------------- |
| `toBe`                       | `sayHello` return value                       |
| `toThrow`                    | `sayHello` invalid input                      |
| `toEqual`                    | `createUser` exact shape                      |
| `toMatchObject`              | `formatUser`, `createPost`, `findUserByEmail` |
| `toHaveProperty("a.b", val)` | `createUser` nested address                   |
| `toContain(primitive)`       | `addSkill`, `createPost` tags                 |
| `toContainEqual(object)`     | `filterUsersByCountry`, `getPostsByAuthor`    |
| `toHaveLength(n)`            | arrays throughout                             |
| `toBeNull()`                 | `findUserByEmail` not-found contract          |
| `toBeUndefined()`            | `formatUser` field exclusion                  |
| `toBeDefined()`              | `createPost` timestamp                        |
| `toBeGreaterThan(n)`         | `countPostsByAuthor`                          |

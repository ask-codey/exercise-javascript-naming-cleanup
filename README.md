# Exercise: Clean Up the Bakery's Names (JavaScript and TypeScript)

Exercise code for the lesson **Exercise: Clean Up the Bakery's Names (JavaScript and TypeScript)** in the JavaScript and TypeScript Standards: Naming Conventions course on [ask-codey.com](https://www.ask-codey.com).

Maple Street Bakery's order code works, but it was written with a mix of habits: snake_case, PascalCase methods, type prefixes, abbreviations and an `I` on an interface. You'll rename everything in `src/` to the bakery's naming standard. Two checks tell you when you're done: ESLint's naming rule reports every name that breaks the standard, and the tests reach the code by its new names.

## What's here

- `src/orders.ts`: the order lines and orders, and the sales tax rate. For you to rename.
- `src/OrderRepository.ts`: where orders are kept while the app runs. For you to rename, file name included.
- `src/main.ts`: places two orders and prints them. For you to rename.
- `test/orders.test.js` and `test/order-repository.test.js`: tests that reach your code by its new names. You don't need to change these.
- `eslint.config.mjs`: the bakery's naming standard, written for typescript-eslint's `naming-convention` rule. You don't need to change it.
- `package.json`, `package-lock.json` and `tsconfig.json`: the project's settings and its scripts, `start`, `lint` and `test`. Ready to use.

## Before you start

You need Node.js 24 or later: in a terminal, `node --version` prints it. Then, in VS Code's terminal, in this folder, run:

```bash
npm install
```

npm downloads ESLint, TypeScript and typescript-eslint into a `node_modules` folder, which `.gitignore` keeps out of Git.

## Run it

```bash
npm start
```

It prints the two orders and how many are unpaid. It works before you start, and it must print the same three lines when you're done: renaming changes no behavior.

## Check your work

Two checks, and both must pass:

```bash
npm run lint
npm test
```

At first `npm run lint` reports 23 problems and every test fails: that is expected. Each message names the file, the line, the kind of name and what's wrong, for example *Class name `order_line` must match one of the following formats: PascalCase*. Each failing test says what to rename, for example *Rename qty to quantity: whole words, not abbreviations.*

## What to do

**1. Fix every name ESLint reports.** Run `npm run lint`. For each name it reports, keep the same words and join them in the style the message asks for: `order_line` becomes `OrderLine`, `find_by_id` becomes `findById`, `maya_order` becomes `mayaOrder`. Two exceptions: names that are also in the table below take the table's name, and `IOrderRepository` drops its `I`, becoming `OrderRepository` (the bakery doesn't use an `I` on interfaces).

**2. Make the changes ESLint can't decide.** These follow the bakery's standard, but no tool can tell which word you meant:

| Now | Change it to | Why |
|---|---|---|
| `salesTaxRate` | `SALES_TAX_RATE` | A value at the top of a file that never changes is a constant, in capitals |
| `qty` | `quantity` | Whole words, not abbreviations |
| `strName` | `name` | No type in the name |
| `paid` | `isPaid` | A true-or-false name reads like a question |
| `_lines` | `#lines` | A private field uses JavaScript's own `#` |
| `m_orders` | `#orders` | The same, and `m_` is a prefix that says nothing |
| `InMemoryOrderRepo` | `InMemoryOrderRepository` | Whole words |
| `Repo` | `repository` | Whole words |
| `src/OrderRepository.ts` | `src/order-repository.ts` | The bakery's file names are kebab-case |

**3. Run all three again.** `npm run lint` reports nothing, `npm test` passes every test, and `npm start` prints the same three lines as before.

## The rules

- Rename only. Don't change what the code does: `npm start` must print the same lines before and after.
- Every use of a name changes with it, in every file.
- Don't change the tests or `eslint.config.mjs`.

## Tips

- Use **Rename** (F2 in VS Code) on a name, not retyping: it changes the name and every place that uses it, in all three files.
- Rename the file in VS Code's Explorer (right-click, **Rename**). VS Code asks whether to update the imports that use it: choose **Yes**. If it doesn't ask, change `"./OrderRepository.ts"` in `src/main.ts` by hand.
- If Rename won't add the `#` to `_lines` or `m_orders`, change the field and each `this._lines` (or `this.m_orders`) in that file by hand. Each field is used in one file only.
- Work one file at a time, and run `npm run lint` after each. Fewer problems each time means you're on track.

## Hand it in

When it works, push your solution to a public repo of your own on GitHub, then paste that repo's address into **Submit your exercise** on the lesson page at [ask-codey.com](https://www.ask-codey.com). That's what completes the lesson. The lesson page shows the Git commands, step by step.

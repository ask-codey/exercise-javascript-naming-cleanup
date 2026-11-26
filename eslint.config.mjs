// The bakery's naming standard, checked by typescript-eslint's naming-convention rule, as in the lesson
// "Checking Names with ESLint". Run it with: npm run lint. You don't need to change this file.
import tseslint from "typescript-eslint";

export default tseslint.config({
  files: ["src/**/*.ts"],
  extends: [tseslint.configs.base],
  languageOptions: { parserOptions: { projectService: true } },
  rules: {
    "@typescript-eslint/naming-convention": [
      "error",
      // Most names are camelCase: variables, functions, methods, properties, parameters.
      { selector: "default", format: ["camelCase"] },
      // A const at the top of a file may also be a constant in capitals: SALES_TAX_RATE.
      { selector: "variable", modifiers: ["const", "global"], format: ["camelCase", "UPPER_CASE"] },
      // Classes, interfaces, types and enums are PascalCase.
      { selector: "typeLike", format: ["PascalCase"] },
      // The bakery's house style: no I in front of an interface's name.
      { selector: "interface", format: ["PascalCase"], custom: { regex: "^I[A-Z]", match: false } },
    ],
  },
});

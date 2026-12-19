import ts from "typescript-eslint";
export default [
  {
    ignores: [
      "**/.next/**",
      "**/dist/**",
      "**/node_modules/**",
      "**/next-env.d.ts",
      "**/coverage/**",
      "**/public/sw.js",
    ],
  },
  ...ts.configs.recommended,
  {
    files: ["**/*.ts", "**/*.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        { patterns: ["@ff/features/*/*", "@ff/*/src/*", "**/apps/*/src/*"] },
      ],
    },
  },
];

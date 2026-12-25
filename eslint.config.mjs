export default [
  {
    files: ["script.js"],
    languageOptions: {
      sourceType: "script",
      globals: {
        AbortController: "readonly",
        catalog: "readonly",
        clearTimeout: "readonly",
        crypto: "readonly",
        document: "readonly",
        fetch: "readonly",
        FormData: "readonly",
        navigator: "readonly",
        setTimeout: "readonly",
        window: "readonly",
      },
    },
    rules: {
      "no-undef": "error",
      "no-unused-vars": "error",
      "no-unreachable": "error",
      "no-dupe-keys": "error",
      "no-constant-condition": "error",
      "no-eval": "error",
    },
  },
];

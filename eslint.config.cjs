module.exports = [
  { ignores: ["generator-exercise/**"] },
  {
    files: ["**/*.js"],
    languageOptions: { ecmaVersion: 2021, sourceType: "module" },
    rules: { "eol-last": ["error", "always"] },
  },
];

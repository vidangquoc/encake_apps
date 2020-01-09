//module.exports = {
//  root: true,
//  extends: '@react-native-community',
//};

module.exports = {
  root: true,
  parserOptions: {
    "jsx": true,
    "useJSXTextNode": true
  },
  extends: [
    //"@react-native-community",
    "plugin:@typescript-eslint/recommended",
    //"tslint-no-circular-imports",
    //"prettier",
    //"prettier/@typescript-eslint",
  ],
  plugins: ["@typescript-eslint", "react-hooks"],
  rules: {
    "@typescript-eslint/explicit-function-return-type": "off",
    "react-hooks/rules-of-hooks": "error",
    "react-hooks/exhaustive-deps": "warn",
    //"@typescript-eslint/no-use-before-define": ["error", { "variables": false }],
    "@typescript-eslint/no-use-before-define": 0,
    "@typescript-eslint/no-unused-vars": 0,
    "@typescript-eslint/no-explicit-any": 0,
    "@typescript-eslint/camelcase": 0,
  },
};

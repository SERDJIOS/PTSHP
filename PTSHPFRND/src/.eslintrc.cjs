module.exports = {
    root: true,
    env: { browser: true, es2020: true },
    extends: [
      'plugin:react/jsx-runtime',
      'eslint:recommended',
      'plugin:react/recommended',
      'plugin:react/jsx-runtime',
      'plugin:react-hooks/recommended',
    ],
    ignorePatterns: ['dist', '.eslintrc.cjs'],
    parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
    settings: { react: { version: '18.2' } },
    plugins: ['react-refresh'],
    rules: {
      'react/jsx-no-target-blank': 'off',
      "react/prop-types": "off",
      
       "jsx-a11y/no-static-element-interactions": "off",
       "jsx-a11y/click-events-have-key-events": "off",
         "react/jsx-no-bind": "off",
         "react/no-unescaped-entities": "off",
          "react/react-in-jsx-scope": "off",
      
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  }
  
# Brickbreaker

A Javascript based Breakout Game Variation.

Class Project for the Digital Career Institute.

## Development

```bash
npm --init
```

```bash
npm i -D @typescript-eslint/eslint-plugin @typescript-eslint/parser eslint eslint-config-airbnb-base eslint-plugin-import
```

```json
	"scripts": {
		"lint": "eslint -c .eslintrc.js --ext .ts src",
		"lint:fix": "eslint -c .eslintrc.js --ext .ts src --fix",
		"tsc": "eslint -c .eslintrc.js --ext .ts src"
	},
```


```bash
tsc --init
```

```json
{
	"compilerOptions": {
		"target": "es5", 
		"outDir": "lib",
		"rootDir": "src",
		"strict": true,
		"noImplicitAny": true,
		"noImplicitThis": true,
		"noUnusedLocals": true,
		"noImplicitReturns": true,
		"esModuleInterop": true,
		"skipLibCheck": true,
		"forceConsistentCasingInFileNames": true
	}
}
```

```bash
eslint --init
```

```js
module.exports = {
  env: {
    browser: true,
    es2021: true,
  },
  extends: [
    'airbnb-base',
		"eslint:recommended",
    "plugin:@typescript-eslint/eslint-recommended",
    "plugin:@typescript-eslint/recommended",
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 12,
    sourceType: 'module',
  },
  plugins: [
    '@typescript-eslint',
  ],
  rules: {
		"no-tabs": ["error", { allowIndentationTabs: true }],
		"linebreak-style": [0, "unix"],
		"no-mixed-spaces-and-tabs":0, 
  },
};
```

```bash
touch .eslintignore
```

    node_modules
    dist
    .eslintrc.js

```bash
touch .prettierignore
```

```txt
*.js
*.ts
```

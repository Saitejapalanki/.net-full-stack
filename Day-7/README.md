# TypeScript-OOP

Inheritance & polymorphism examples in TypeScript (no external libraries besides the TypeScript compiler).

## Structure
```
TypeScript-OOP/
├── inheritance/   single, multilevel, hierarchical, multiple, hybrid
├── polymorphism/  method-overriding
├── tsconfig.json
└── package.json
```

## Prerequisites
Node.js 16+ and npm.

## Run
```bash
npm install          # installs the TypeScript compiler
npm run build        # compiles .ts files into dist/
node dist/inheritance/single.js
node dist/inheritance/multilevel.js
node dist/inheritance/hierarchical.js
node dist/inheritance/multiple.js
node dist/inheritance/hybrid.js
node dist/polymorphism/method-overriding.js
```
Or run everything: `npm start`

Without npm scripts: `npx tsc` then `node dist/...`.

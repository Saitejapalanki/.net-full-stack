# Employee Management Application (TypeScript)

## Requirements
- Node.js (LTS)
- VS Code

## Run in VS Code
1. Extract this folder.
2. Open the `Employee-Management` folder in VS Code.
3. Open Terminal > New Terminal.
4. Run:

```bash
npm install
npm run build
npm start
```

Or run `npm run dev` to build and execute in one command.

## Project structure
- `src/models`: Employee, Department and Manager classes
- `src/services`: employee operations
- `src/decorators`: class, method and property decorators
- `src/main.ts`: application entry point
- `dist`: generated JavaScript output (created by `npm run build`)

The `Required` property decorator rejects empty values when the decorated property is assigned.

# Student App — Angular Fundamentals Practice

A simple Angular application with three standalone components:
- Header: app name and navigation links
- Home: welcome message and Angular introduction
- Footer: copyright information

## Requirements
- Node.js (use a currently supported LTS release)
- npm

## Run in VS Code
1. Extract the `student-app` folder.
2. Open that folder in VS Code (File → Open Folder).
3. Open Terminal → New Terminal.
4. Check versions:
   ```bash
   node -v
   npm -v
   ```
5. Install dependencies:
   ```bash
   npm install
   ```
6. Start the development server:
   ```bash
   npm start
   ```
7. Open `http://localhost:4200` if it does not open automatically.

## Build
```bash
npm run build
```

## Angular CLI
The project has Angular CLI as a local development dependency. You can also run:
```bash
npx ng version
npx ng generate component components/example
```

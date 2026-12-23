# Job Application Portal (Angular reactive forms)

## Run it
1. Install Node.js 22 or 24 LTS (check with `node -v`).
2. Unzip, then open a terminal in the `job-application-portal` folder.
3. `npm install`
4. `npm start` (opens http://localhost:4200)
5. Production build, if needed: `npm run build` (output in `dist/`)

## Test it
1. Open **Apply Now** and click **Check errors** to see all validation messages.
2. Try `applicant@example.com` (domain error), password `job123` (strength errors), username `123john`.
3. Switch Fresher / Experienced to see fields and validators change.
4. Add two skills with the same name (duplicate error).
5. Click **Load sample**, then **Submit application**.
6. Open **Applications** from the navbar: search, filter, view details, delete.

Data is held in memory, so refreshing or typing a URL clears it. Navigate with the navbar.

## Structure
    src/main.ts                 bootstrap and root component
    src/app/app.routes.ts       routes
    src/app/components/         header, home, form, list, details
    src/app/models/             TypeScript interfaces
    src/app/services/           ApplicationService
    src/app/validators/         custom validators
    src/app/pipes/              experience pipe

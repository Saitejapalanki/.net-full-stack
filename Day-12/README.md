# Employee Management – Angular (Protected Routes & Structural Directives)

Role-based Employee Management app built with Angular, Route Guards, `*ngIf`, `*ngFor`, `ngSwitch` and Bootstrap.
Static data only (no backend). localStorage authentication is for practice only.

## Run
```bash
npm install
npm start          # or: ng serve
```
Open http://localhost:4200

## Demo credentials
| Email | Password | Role |
|-------|----------|------|
| admin@gmail.com | Admin@123 | ADMIN |
| employee@gmail.com | Employee@123 | EMPLOYEE |

## Routes
| Route | Access |
|-------|--------|
| `/login` | Public |
| `/admin/dashboard` | Admin only |
| `/admin/employees` | Admin only |
| `/employee/dashboard` | Employee only |
| `/unauthorized` | Public |

Not logged in → `/login`. Wrong role → `/unauthorized`.

## Structure
```
src/app/
├── components/  header, footer, login, admin-dashboard, employee-dashboard, employee-list, unauthorized
├── guards/      auth.guard.ts (logged in?), role.guard.ts (correct role?)
├── services/    auth.service.ts (localStorage login/logout), employee.service.ts (static data)
├── models/      user, employee, task
├── app.routes.ts
└── app.ts / app.html
```

## Where each requirement is implemented
- `*ngIf`: login error, Login/Logout buttons and role-based nav links (header), add/edit form (employee-list)
- `*ngFor`: employees (employee-list, 6 records), tasks (employee-dashboard)
- `ngSwitch`: task status badge (employee-dashboard)
- Guards: `guards/` + `app.routes.ts`
- Logout: `AuthService.logout()` clears localStorage, then redirects to `/login`

Legacy directives need `CommonModule` (imported in each component). Modern Angular also offers `@if`, `@for`, `@switch`.

# Angular and C# projects

This collection follows my progress from HTML forms to Angular applications and C# console programs. Each project lives in its own folder. Start with the examples below to explore the code by feature.

## Angular and TypeScript

| Project | Where to start |
| --- | --- |
| [Job applications](Day-16) | Compare the [custom validators](Day-16/src/app/validators/custom.validators.ts) with the [application service](Day-16/src/app/services/application.service.ts) to see how the form and data layer work together. |
| [Appointment scheduling](Day-15) | The [date directive](Day-15/src/app/directives/no-past-date.directive.ts) handles past dates. Separate components display the form, list and summary. |
| [Show catalog](Day-14) | Follow the [show service](Day-14/src/app/services/show.service.ts) from the catalog to the details view. |

## C# and .NET

| Project | Where to start |
| --- | --- |
| [Vehicle rentals](Day-18) | Compare [Vehicle](Day-18/Vehicle.cs) with [Car](Day-18/Car.cs), then follow the rental logic in [RentalService](Day-18/RentalService.cs). |
| [Banking console](Day-17) | Review [BankAccount](Day-17/BankAccount.cs) and [Transaction](Day-17/Transaction.cs). The project README includes sample inputs for deposits and withdrawals. |

## Running an example

- **Angular** — Open the project folder, install dependencies with `npm ci`, then start the development server with `npx ng serve`. Check that your Node.js version supports the Angular version in that folder.
- **Banking console** — Install the .NET 10 SDK, open `Day-17` and run `dotnet run`. Use fictional account details.
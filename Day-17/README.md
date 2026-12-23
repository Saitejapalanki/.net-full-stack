# BankingManagement (C# console app)

## Run it
1. Install the .NET 10 SDK and check with `dotnet --version`.
2. Unzip, then open a terminal in the `BankingManagement` folder.
3. `dotnet run`

In Visual Studio 2026, open `BankingManagement.csproj` and press Ctrl+F5.

## Test it (sample data only)
1. Option 1: create 1234567890, Savings, deposit 25000, activate (y).
2. Option 1 again: create 2345678901.
3. Option 2: enter `5000,-10,abc,1000` (invalid values are skipped).
4. Option 3: try 30000 (over limit), then 1000.
5. Option 8: transfer 2000 to the second account.
6. Options 4, 5, 6: balance, details, history.
7. Option 7: interest, projection and loan (100000, 10, 2 gives 5000 a month).
8. Option 9: statistics. Option 3 with three wrong PINs locks the account.
9. Option 10: exit. Data is kept only while the program runs.

## Files
- `Program.cs`: menu loop and operations
- `BankAccount.cs`: account fields and methods
- `Transaction.cs`: one history record
- `Input.cs`: validated console input

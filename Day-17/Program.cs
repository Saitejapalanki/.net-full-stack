using System;

class Program
{
    static void Main()
    {
        int choice;
        do
        {
            Console.Clear();
            BankAccount.DisplayBankName();
            BankAccount.DisplayMenu();
            choice = Input.Int("Enter your choice: ");
            if (choice == 10) break;

            switch (choice)
            {
                case 1:
                    BankAccount newAccount = new BankAccount();
                    newAccount.CreateAccount();
                    break;
                case 2:
                case 3:
                case 4:
                case 5:
                case 6:
                case 7:
                case 8:
                    HandleAccount(choice);
                    break;
                case 9:
                    ShowStatistics();
                    break;
                default:
                    Console.WriteLine("Invalid menu option. Choose 1 to 10.");
                    break;
            }

            Console.WriteLine("\nPress any key to continue...");
            Console.ReadKey(true);
        } while (choice != 10);

        Console.WriteLine("Thank you for banking with us.");
    }

    static void HandleAccount(int choice)
    {
        BankAccount account = BankAccount.Find(Input.Long("Your account number: "));
        if (account == null)
        {
            Console.WriteLine("Account not found. Create it first.");
            return;
        }
        if (!account.isActive)
        {
            Console.WriteLine("Warning: this account is inactive.");
        }

        switch (choice)
        {
            case 2: DepositMany(account); break;
            case 3:
                if (account.VerifyPin()) account.Withdraw(Input.Decimal("Withdrawal amount: "));
                break;
            case 4: Console.WriteLine("Current Balance: " + BankAccount.Money(account.CheckBalance())); break;
            case 5: account.DisplayAccountDetails(); break;
            case 6: account.DisplayTransactions(); break;
            case 7: ShowInterest(account); break;
            case 8:
                if (account.VerifyPin())
                {
                    BankAccount receiver = BankAccount.Find(Input.Long("Receiver account number: "));
                    account.TransferAmount(receiver, Input.Decimal("Transfer amount: "));
                }
                break;
        }
    }

    static void DepositMany(BankAccount account)
    {
        string[] values = Input.Text("Deposit amount(s), separated by commas: ").Split(',');
        foreach (string value in values)
        {
            decimal amount;
            if (!decimal.TryParse(value, out amount) || amount <= 0 || amount > 1000000000m)
            {
                Console.WriteLine("Skipped invalid amount: " + value);
                continue;
            }
            account.Deposit(amount);
        }
    }

    static void ShowInterest(BankAccount account)
    {
        Console.WriteLine("Interest Rate    : " + account.GetInterestRate() + "%");
        Console.WriteLine("Annual Interest  : " + BankAccount.Money(account.CalculateInterest()));
        Console.WriteLine("Original Balance : " + BankAccount.Money(account.balance));
        Console.WriteLine("\n5-year projection (compound interest):");
        account.DisplayProjection();

        if (!Input.Yes("\nCalculate a loan?")) return;

        decimal principal = Input.Decimal("Loan amount: ");
        decimal rate = Input.Decimal("Annual interest rate (%): ");
        int years = Input.Int("Duration in years: ");
        if (principal <= 0 || rate < 0 || rate > 100 || years < 1 || years > 40)
        {
            Console.WriteLine("Invalid loan values.");
            return;
        }

        decimal interest, repayment, installment;
        BankAccount.CalculateLoanDetails(principal, rate, years, out interest, out repayment, out installment);
        Console.WriteLine("Total Interest      : " + BankAccount.Money(interest));
        Console.WriteLine("Total Repayment     : " + BankAccount.Money(repayment));
        Console.WriteLine("Monthly Installment : " + BankAccount.Money(installment));
    }

    static void ShowStatistics()
    {
        BankAccount.DisplayBankStatistics();
        foreach (BankAccount account in BankAccount.accounts)
        {
            // Value type: the copy changes, the original does not
            decimal copy = account.balance;
            copy += 1;
            // Reference type: both names point to the same object
            BankAccount sameAccount = account;
            Console.WriteLine(sameAccount.accountNumber + " | " + sameAccount.accountHolderName
                + " | " + BankAccount.Money(account.balance) + " (changed copy: " + BankAccount.Money(copy) + ")");
        }
    }
}

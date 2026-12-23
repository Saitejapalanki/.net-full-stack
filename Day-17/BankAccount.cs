using System;
using System.Collections.Generic;

class BankAccount
{
    // Instance variables: each object has its own copy
    public long accountNumber;
    public string accountHolderName;
    public decimal balance;
    public string accountType;
    public int age;
    public char gender;
    public bool isActive;
    private string pin;
    private bool isLocked;
    private List<Transaction> transactions = new List<Transaction>();

    // Static variables: one copy shared by all objects
    public static string bankName = "ABC Bank";
    public static int totalAccounts = 0;
    public static int totalTransactions = 0;
    public static List<BankAccount> accounts = new List<BankAccount>();

    // Constant and readonly fields
    public const decimal MINIMUM_BALANCE = 500m;
    public const decimal MAXIMUM_WITHDRAWAL = 25000m;
    public readonly DateTime accountCreatedDate = DateTime.Now;

    // ---------- Static methods ----------
    public static void DisplayBankName()
    {
        Console.WriteLine("Welcome to " + bankName);
    }

    public static void DisplayMenu()
    {
        Console.WriteLine("====================================");
        Console.WriteLine("       BANKING MANAGEMENT SYSTEM");
        Console.WriteLine("====================================\n");
        Console.WriteLine("1. Create Bank Account\n2. Deposit Amount\n3. Withdraw Amount\n4. Check Balance");
        Console.WriteLine("5. Display Account Details\n6. Display Transaction History\n7. Calculate Interest");
        Console.WriteLine("8. Transfer Amount\n9. Display Bank Statistics\n10. Exit\n");
    }

    public static void DisplayBankStatistics()
    {
        Console.WriteLine("Total Accounts     : " + totalAccounts);
        Console.WriteLine("Total Transactions : " + totalTransactions);
    }

    public static bool ValidateAccountNumber(long number)
    {
        return number >= 1000000000L && number <= 9999999999L;
    }

    public static BankAccount Find(long number)
    {
        foreach (BankAccount account in accounts)
        {
            if (account.accountNumber == number) return account;
        }
        return null;
    }

    public static string Money(decimal amount)
    {
        return "Rs. " + amount.ToString("0.##");
    }

    // ---------- Method parameters ----------
    // Pass by value: changing the parameter does not change the caller's variable
    public static decimal CalculateAnnualInterest(decimal amount, decimal rate)
    {
        amount = amount * rate / 100;
        return amount;
    }

    // ref: changes the caller's variable
    public static void UpdateBalance(ref decimal currentBalance, decimal transactionAmount)
    {
        Console.WriteLine("Previous Balance : " + Money(currentBalance));
        currentBalance += transactionAmount;
        Console.WriteLine("Updated Balance  : " + Money(currentBalance));
    }

    // out: returns several values
    public static void CalculateLoanDetails(decimal principal, decimal rate, int years,
        out decimal interest, out decimal repayment, out decimal installment)
    {
        interest = principal * rate * years / 100;
        repayment = principal + interest;
        installment = repayment / (years * 12);
    }

    // ---------- Instance methods ----------
    public void CreateAccount()
    {
        while (true)
        {
            accountNumber = Input.Long("Account number (10 digits): ");
            if (!ValidateAccountNumber(accountNumber)) Console.WriteLine("Account number must have 10 digits.");
            else if (Find(accountNumber) != null) Console.WriteLine("Account number already exists.");
            else break;
        }

        accountHolderName = Input.Text("Account holder name: ");

        age = Input.Int("Age: ");
        while (age < 18 || age > 120)
        {
            Console.WriteLine("Age must be between 18 and 120.");
            age = Input.Int("Age: ");
        }

        do
        {
            Console.Write("Gender (M/F/O): ");
            int code = Console.Read();
            if (code == -1) Environment.Exit(0);
            if (code != '\n') Console.ReadLine();   // clear the rest of the line
            Console.WriteLine("Integer value of the character read: " + code);
            gender = char.ToUpper((char)code);
        } while (gender != 'M' && gender != 'F' && gender != 'O');

        accountType = null;
        while (accountType == null)
        {
            switch (Input.Int("Account type (1. Savings  2. Current  3. Salary): "))
            {
                case 1: accountType = "Savings"; break;
                case 2: accountType = "Current"; break;
                case 3: accountType = "Salary"; break;
                default: Console.WriteLine("Invalid account type."); break;
            }
        }

        balance = Input.Decimal("Opening deposit (minimum Rs. 500): ");
        while (balance < MINIMUM_BALANCE)
        {
            Console.WriteLine("Opening deposit is too low.");
            balance = Input.Decimal("Opening deposit: ");
        }

        pin = Input.Text("Set a 4-digit practice PIN: ");
        int pinNumber;
        while (pin.Length != 4 || !int.TryParse(pin, out pinNumber) || pinNumber < 0)
        {
            pin = Input.Text("PIN must be 4 digits: ");
        }

        isActive = Input.Yes("Activate the account now?");

        accounts.Add(this);
        totalAccounts++;
        AddTransaction("Deposit", balance);
        totalTransactions++;
        Console.WriteLine("\nAccount created successfully!");
    }

    public bool Deposit(decimal amount)
    {
        if (!isActive)
        {
            Console.WriteLine("Warning: account is inactive.");
            return false;
        }

        if (amount > 0)
        {
            Console.WriteLine("\nTransaction Type : Deposit");
            Console.WriteLine("Deposit Amount   : " + Money(amount));
            UpdateBalance(ref balance, amount);
            AddTransaction("Deposit", amount);
            totalTransactions++;
            Console.WriteLine("Transaction Completed Successfully!");
            return true;
        }
        else
        {
            Console.WriteLine("Error: deposit amount must be greater than zero.");
            return false;
        }
    }

    public void Withdraw(decimal amount)
    {
        if (isActive)
        {
            if (amount > 0)
            {
                if (amount <= MAXIMUM_WITHDRAWAL)
                {
                    if (amount <= balance)
                    {
                        if (balance - amount >= MINIMUM_BALANCE)
                        {
                            Console.WriteLine("\nTransaction Type : Withdrawal");
                            Console.WriteLine("Withdraw Amount  : " + Money(amount));
                            UpdateBalance(ref balance, -amount);
                            AddTransaction("Withdrawal", amount);
                            totalTransactions++;
                            Console.WriteLine("Transaction Completed Successfully!");
                        }
                        else Console.WriteLine("At least " + Money(MINIMUM_BALANCE) + " must remain.");
                    }
                    else Console.WriteLine("Insufficient balance.");
                }
                else Console.WriteLine("Limit per withdrawal is " + Money(MAXIMUM_WITHDRAWAL));
            }
            else Console.WriteLine("Amount must be greater than zero.");
        }
        else Console.WriteLine("Warning: account is inactive.");
    }

    public void TransferAmount(BankAccount receiver, decimal amount)
    {
        if (receiver == null || receiver == this) Console.WriteLine("Transfer failed: invalid receiver.");
        else if (!isActive || !receiver.isActive) Console.WriteLine("Transfer failed: both accounts must be active.");
        else if (amount <= 0) Console.WriteLine("Transfer failed: amount must be greater than zero.");
        else if (balance - amount < MINIMUM_BALANCE) Console.WriteLine("Transfer failed: insufficient balance.");
        else
        {
            balance -= amount;
            receiver.balance += amount;
            AddTransaction("Transfer", amount);
            receiver.AddTransaction("Transfer", amount);
            totalTransactions++;
            Console.WriteLine("Transfer successful. Your balance: " + Money(balance));
        }
    }

    public bool VerifyPin()
    {
        if (isLocked)
        {
            Console.WriteLine("Account Temporarily Locked");
            return false;
        }

        int attempts = 0;
        while (attempts < 3)
        {
            if (Input.Text("Enter PIN: ") == pin) break;
            attempts++;
            Console.WriteLine("Wrong PIN. Attempts left: " + (3 - attempts));
        }

        if (attempts == 3)
        {
            isLocked = true;
            Console.WriteLine("Account Temporarily Locked");
        }
        return !isLocked;
    }

    public decimal CheckBalance()
    {
        return balance;
    }

    public string GetCustomerCategory()
    {
        if (balance >= 100000) return "Platinum";
        else if (balance >= 50000) return "Gold";
        else if (balance >= 10000) return "Silver";
        else return "Regular";
    }

    public decimal GetInterestRate()
    {
        return accountType switch
        {
            "Savings" => 4m,
            "Current" => 0m,
            "Salary" => 3.5m,
            _ => 0m
        };
    }

    public decimal CalculateInterest()
    {
        return CalculateAnnualInterest(balance, GetInterestRate());
    }

    public void DisplayProjection()
    {
        decimal projected = balance;
        for (int year = 1; year <= 5; year++)
        {
            projected += CalculateAnnualInterest(projected, GetInterestRate());
            Console.WriteLine("Year " + year + ": " + Money(projected));
        }
    }

    public void DisplayAccountDetails()
    {
        Console.WriteLine("====================================");
        Console.WriteLine("         BANK ACCOUNT DETAILS");
        Console.WriteLine("====================================\n");
        Console.WriteLine("Bank Name       : " + bankName);
        Console.WriteLine("Account Number  : " + accountNumber);
        Console.WriteLine("Account Holder  : " + accountHolderName);
        Console.WriteLine("Age / Gender    : " + age + " / " + gender);
        Console.WriteLine("Account Type    : " + accountType);
        Console.WriteLine("Account Balance : " + Money(balance));
        Console.WriteLine("Account Status  : " + (isActive ? "Active" : "Inactive"));
        Console.WriteLine("Customer Type   : " + GetCustomerCategory());
        Console.WriteLine("Created On      : " + accountCreatedDate.ToString("dd-MM-yyyy"));
    }

    public void DisplayTransactions()
    {
        foreach (Transaction t in transactions)
        {
            Console.WriteLine("#" + t.id + " | " + t.type + " | " + Money(t.amount) + " | "
                + t.date.ToString("dd-MM-yyyy HH:mm:ss") + " | Balance " + Money(t.remainingBalance));
        }
    }

    private void AddTransaction(string type, decimal amount)
    {
        transactions.Add(new Transaction(type, amount, balance));
    }
}

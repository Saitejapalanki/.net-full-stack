using System;

class Transaction
{
    private static int nextId = 1;

    public int id;
    public string type;
    public decimal amount;
    public DateTime date;
    public decimal remainingBalance;

    public Transaction(string type, decimal amount, decimal remainingBalance)
    {
        id = nextId++;
        this.type = type;
        this.amount = amount;
        this.remainingBalance = remainingBalance;
        date = DateTime.Now;
    }
}

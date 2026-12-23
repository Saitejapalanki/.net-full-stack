using System;

// Shared input helpers, so TryParse logic is written only once.
static class Input
{
    public static string Text(string prompt)
    {
        while (true)
        {
            Console.Write(prompt);
            string value = Console.ReadLine();
            if (value == null) Environment.Exit(0);   // input stream closed
            if (value.Trim().Length > 0) return value.Trim();
            Console.WriteLine("Value cannot be empty.");
        }
    }

    public static int Int(string prompt)
    {
        int number;
        while (!int.TryParse(Text(prompt), out number)) Console.WriteLine("Enter a whole number.");
        return number;
    }

    public static long Long(string prompt)
    {
        long number;
        while (!long.TryParse(Text(prompt), out number)) Console.WriteLine("Enter digits only.");
        return number;
    }

    public static decimal Decimal(string prompt)
    {
        decimal number;
        while (!decimal.TryParse(Text(prompt), out number) || number < -1000000000m || number > 1000000000m)
            Console.WriteLine("Enter a valid number (up to 1000000000).");
        return number;
    }

    public static bool Yes(string prompt)
    {
        return Text(prompt + " (y/n): ").ToLower() == "y";
    }
}

namespace VehicleRentalSystem;

public static class InputHelper
{
    public static string ReadText(string prompt)
    {
        while (true)
        {
            Console.Write(prompt);
            string text = Console.ReadLine();
            if (text == null) Environment.Exit(0);
            if (!string.IsNullOrWhiteSpace(text)) return text.Trim();
            Console.WriteLine("A value is required.");
        }
    }

    public static int ReadInt(string prompt, int min = 1, int max = int.MaxValue)
    {
        while (true)
        {
            if (int.TryParse(ReadText(prompt), out int value) && value >= min && value <= max) return value;
            Console.WriteLine($"Enter a whole number from {min} to {max}.");
        }
    }

    public static decimal ReadDecimal(string prompt, decimal min = 0.01m, decimal max = 1000000)
    {
        while (true)
        {
            if (decimal.TryParse(ReadText(prompt), out decimal value) && value >= min && value <= max) return value;
            Console.WriteLine($"Enter a number from {min} to {max}.");
        }
    }

    public static bool ReadYesNo(string prompt) =>
        ReadText(prompt + " (y/n): ").Equals("y", StringComparison.OrdinalIgnoreCase);

    public static string ReadHidden(string prompt)
    {
        if (Console.IsInputRedirected) return ReadText(prompt);
        Console.Write(prompt);
        string text = "";
        ConsoleKeyInfo key;
        while ((key = Console.ReadKey(true)).Key != ConsoleKey.Enter)
        {
            if (key.Key == ConsoleKey.Backspace) { if (text.Length > 0) text = text[..^1]; }
            else text += key.KeyChar;
        }
        Console.WriteLine();
        return text;
    }
}

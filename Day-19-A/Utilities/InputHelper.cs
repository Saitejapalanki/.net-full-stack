using CourierManagement.Exceptions;
using CourierManagement.Services;
namespace CourierManagement.Utilities;

public static class InputHelper
{
    public static string ReadText(string prompt)
    {
        while (true)
        {
            Console.Write(prompt + ": ");
            string input = Console.ReadLine();
            if (input == null) Environment.Exit(0);
            if (!string.IsNullOrWhiteSpace(input)) return input.Trim();
            Console.WriteLine("This field is required.");
        }
    }

    public static decimal ReadNumber(string prompt, decimal min = 0)
    {
        while (true)
        {
            try
            {
                decimal value = decimal.Parse(ReadText(prompt));
                if (value < min) throw new ArgumentException($"Value must be at least {min}.");
                return value;
            }
            catch (FormatException) { Console.WriteLine("FormatException: please enter a number."); }
            catch (OverflowException) { Console.WriteLine("OverflowException: the number is too large."); }
            catch (ArgumentException e) { Console.WriteLine(e.Message); }
        }
    }

    public static double ReadWeight()
    {
        while (true)
        {
            try
            {
                double weight = (double)ReadNumber("Enter Package Weight (kg)", decimal.MinValue);
                ShipmentService.ValidateWeight(weight);
                return weight;
            }
            catch (InvalidWeightException e) { Console.WriteLine($"InvalidWeightException: {e.Message}"); }
        }
    }
}

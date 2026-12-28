using CourierManagement.Models;
using CourierManagement.Services;
namespace CourierManagement.Utilities;

public static class Demo
{
    public static void DisplayTrackingInformation(dynamic info) => Console.WriteLine($"{info} ({info.GetType().Name})");

    static void Test(Action action)
    {
        try { action(); }
        catch (FormatException e) { Console.WriteLine("FormatException: " + e.Message); }
        catch (OverflowException e) { Console.WriteLine("OverflowException: " + e.Message); }
        catch (DivideByZeroException e) { Console.WriteLine("DivideByZeroException: " + e.Message); }
        catch (NullReferenceException e) { Console.WriteLine("NullReferenceException: " + e.Message); }
        catch (IndexOutOfRangeException e) { Console.WriteLine("IndexOutOfRangeException: " + e.Message); }
        catch (FileNotFoundException e) { Console.WriteLine("FileNotFoundException: " + e.Message); }
        catch (ArgumentException e) when (e.ParamName == "weight") { Console.WriteLine("Filtered ArgumentException: " + e.Message); }
        catch (ArgumentException e) { Console.WriteLine("ArgumentException: " + e.Message); }
        finally { Console.WriteLine("Operation completed."); }
    }

    public static void Run()
    {
        Console.WriteLine("--- Records ---");
        var a = new Customer("C1", "Ravi Kumar", "ravi@example.com", "9000000000", "Vijayawada");
        var b = a with { };
        var c = a with { Address = "Hyderabad" };
        Console.WriteLine($"{a}\n{b}\nRecord Equality: {a == b}\nOriginal Address: {a.Address}\nUpdated Address: {c.Address}");

        Console.WriteLine("--- Struct copy ---");
        var original = new PackageDimensions(50, 40, 30);
        var copy = original;
        copy.Length = 80;
        original.DisplayDimensions();
        copy.DisplayDimensions();

        Console.WriteLine("--- Overloading ---");
        var s = new ShipmentService();
        Console.WriteLine($"{s.CalculateCharge(10)}, {s.CalculateCharge(10, 100)}, {s.CalculateCharge(10, 100, 50m)}");

        Console.WriteLine("--- Overriding ---");
        Shipment[] items =
        {
            new DomesticShipment("D1", "A", "B", "Vijayawada", "Hyderabad", 10, 275, "Telangana"),
            new InternationalShipment("I1", "A", "B", "Vijayawada", "London", 10, "UK", 1000),
            new ExpressShipment("E1", "A", "B", "Vijayawada", "Hyderabad", 10, 275, "Telangana", "High", 24)
        };
        foreach (Shipment item in items) Console.WriteLine($"{item.Type}: Rs. {item.CalculateDeliveryCharge()}");

        Console.WriteLine("--- Dynamic ---");
        var fixedType = 10;              // type fixed at compile time
        dynamic value = fixedType;       // type resolved at run time
        DisplayTrackingInformation(value);
        value = "TR-SH1001";
        DisplayTrackingInformation(value);
        DisplayTrackingInformation(items[0].Tracking);
        DisplayTrackingInformation(true);
        try { Console.WriteLine(value.MissingMember); }
        catch (Microsoft.CSharp.RuntimeBinder.RuntimeBinderException e) { Console.WriteLine("Binding error: " + e.Message); }

        Console.WriteLine("--- Exceptions ---");
        int zero = 0;
        Test(() => int.Parse("abc"));
        Test(() => int.Parse("99999999999"));
        Test(() => Console.WriteLine(100 / zero));
        Test(() => { Shipment none = null; none.DisplayShipmentDetails(); });
        Test(() => Console.WriteLine(items[5].Type));
        Test(() => File.ReadAllText("missing-report.txt"));
        Test(() => throw new ArgumentException("Weight is invalid.", "weight"));
        Test(() => s.CalculateShipmentBill(-1, 0, 0));
    }
}

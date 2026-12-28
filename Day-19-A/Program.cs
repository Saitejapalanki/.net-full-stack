using CourierManagement.Exceptions;
using CourierManagement.Interfaces;
using CourierManagement.Models;
using CourierManagement.Services;
using CourierManagement.Utilities;
using static CourierManagement.Utilities.InputHelper;

namespace CourierManagement;

public class Program
{
    static readonly ShipmentService shipments = new();
    static readonly DeliveryService delivery = new();

    public static void Main(string[] args)
    {
        if (args.Contains("demo")) { Demo.Run(); return; }
        while (true)
        {
            Console.WriteLine("\n========================================\n     COURIER AND LOGISTICS SYSTEM\n========================================\n" +
                "1. Register Customer\n2. Book Domestic Shipment\n3. Book International Shipment\n4. Book Express Shipment\n" +
                "5. Display All Shipments\n6. Track Shipment\n7. Calculate Delivery Charges\n8. Calculate Package Dimensions\n" +
                "9. Update Delivery Status\n10. Cancel Shipment\n11. Display Shipment Statistics\n12. Exit");
            string choice = ReadText("Enter your choice");
            if (choice == "12") return;
            try { Handle(choice); }
            catch (ShipmentNotFoundException e) { Console.WriteLine(e.Message); }
            catch (InvalidDestinationException e) { Console.WriteLine(e.Message); }
            catch (InvalidWeightException e) { Console.WriteLine(e.Message); }
            catch (DeliveryLimitExceededException e) { Console.WriteLine(e.Message); }
            catch (InvalidOperationException e) { Console.WriteLine(e.Message); }
            catch (Exception e) { Console.WriteLine("Unexpected error: " + e.Message); }
            finally { Console.WriteLine("Operation completed."); }
        }
    }

    static Shipment Ask() => shipments.Find(ReadText("Shipment ID"));

    static void Handle(string choice)
    {
        switch (choice)
        {
            case "1":
                Console.WriteLine(shipments.Register(ReadText("Name"), ReadText("Email"), ReadText("Phone"), ReadText("Address")));
                break;
            case "2": case "3": case "4": Book(choice); break;
            case "5":
                if (shipments.All.Length == 0) Console.WriteLine("No shipments yet.");
                foreach (var s in shipments.All) s.DisplayShipmentDetails();
                break;
            case "6":
                var found = Ask();
                if (found is ITrackable t) delivery.Track(t);
                else Console.WriteLine(found.Tracking);
                break;
            case "7":
                var item = Ask();
                Console.WriteLine($"Delivery Charge: Rs. {item.CalculateDeliveryCharge():0.##}");
                break;
            case "8":
                ReadDimensions().DisplayDimensions();
                break;
            case "9":
                var target = Ask();
                int n = (int)ReadNumber("1=In Transit, 2=Out for Delivery, 3=Delivered");
                if (n < 1 || n > 3) throw new InvalidOperationException("Invalid status.");
                delivery.Update(target, (DeliveryStatus)n);
                Console.WriteLine("Status: " + target.DeliveryStatus);
                break;
            case "10":
                delivery.Update(Ask(), DeliveryStatus.Cancelled);
                Console.WriteLine("Shipment cancelled.");
                break;
            case "11":
                var stats = shipments.GetShipmentStatistics();
                Console.WriteLine($"Total: {stats.Total}");
                var (_, delivered, pending, cancelled) = stats;
                Console.WriteLine($"Delivered: {delivered}\nPending: {pending}\nCancelled: {cancelled}");
                break;
            default: Console.WriteLine("Invalid choice."); break;
        }
    }

    static PackageDimensions ReadDimensions() => new(
        (double)ReadNumber("Length (cm)", 0.1m), (double)ReadNumber("Width (cm)", 0.1m), (double)ReadNumber("Height (cm)", 0.1m));

    static void Book(string choice)
    {
        shipments.CheckLimit();
        string sender = ReadText("Sender Name"), receiver = ReadText("Receiver Name"), source, destination;
        while (true)
        {
            source = ReadText("Source");
            Console.Write("Destination: ");
            destination = Console.ReadLine()?.Trim() ?? "";
            try { ShipmentService.ValidateRoute(source, destination); break; }
            catch (InvalidDestinationException e) { Console.WriteLine(e.Message); }
        }
        double weight = ReadWeight();
        var size = ReadDimensions();
        size.DisplayDimensions();

        Shipment shipment;
        if (choice == "3")
            shipment = new InternationalShipment(shipments.NewId(), sender, receiver, source, destination, weight,
                ReadText("Destination Country"), ReadNumber("Customs Charge"));
        else
        {
            double distance = (double)ReadNumber("Distance (km)", 1);
            string state = ReadText("State");
            shipment = choice == "2"
                ? new DomesticShipment(shipments.NewId(), sender, receiver, source, destination, weight, distance, state)
                : new ExpressShipment(shipments.NewId(), sender, receiver, source, destination, weight, distance, state,
                    ReadText("Priority Level"), (int)ReadNumber("Expected Delivery Hours", 1));
        }
        shipments.Add(shipment);
        shipment.DisplayShipmentDetails();

        decimal customs = shipment is InternationalShipment i ? i.CustomsCharge : 0;
        decimal express = shipment is ExpressShipment ? 200 : 0;
        decimal charge = shipment.CalculateDeliveryCharge() - customs;
        var bill = shipments.CalculateShipmentBill(charge, shipment.InsuranceCharge, customs);
        Console.WriteLine($"\n========== SHIPMENT INVOICE ==========\nBase Delivery Charge : Rs. {charge - express:0.##}\n" +
            $"Express Charge       : Rs. {express}\nCustoms Charge       : Rs. {customs:0.##}\nInsurance Charge     : Rs. {shipment.InsuranceCharge}\n" +
            $"Subtotal             : Rs. {bill.Subtotal:0.##}\nGST (18%)            : Rs. {bill.GstAmount:0.##}\n" +
            $"Final Amount         : Rs. {bill.FinalAmount:0.##}\nShipment Booked Successfully!");
    }
}

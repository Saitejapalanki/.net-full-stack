using CourierManagement.Exceptions;
using CourierManagement.Models;
namespace CourierManagement.Services;

public class ShipmentService
{
    private readonly Shipment[] shipments = new Shipment[100];
    private readonly Customer[] customers = new Customer[100];
    private int count, customerCount;
    private int nextId = 1001;

    public Shipment[] All => shipments[..count];
    public string NewId() => "SH" + nextId++;

    public Customer Register(string name, string email, string phone, string address)
    {
        if (customerCount == customers.Length) throw new InvalidOperationException("Customer storage is full.");
        var customer = new Customer("C" + (101 + customerCount), name, email, phone, address);
        return customers[customerCount++] = customer;
    }

    public void CheckLimit()
    {
        if (All.Count(s => s.BookingDate.Date == DateTime.Today) >= 20 || count == shipments.Length)
            throw new DeliveryLimitExceededException();
    }

    public static void ValidateWeight(double weight)
    {
        if (!(weight > 0 && weight <= 50)) throw new InvalidWeightException();
    }

    public static void ValidateRoute(string source, string destination)
    {
        if (string.IsNullOrWhiteSpace(destination) || source.Trim().Equals(destination.Trim(), StringComparison.OrdinalIgnoreCase))
            throw new InvalidDestinationException();
    }

    public void Add(Shipment shipment)
    {
        CheckLimit();
        ValidateWeight(shipment.Weight);
        ValidateRoute(shipment.Source, shipment.Destination);
        shipments[count++] = shipment;
    }

    public Shipment Find(string id) =>
        All.FirstOrDefault(s => s.ShipmentId.Equals(id, StringComparison.OrdinalIgnoreCase))
        ?? throw new ShipmentNotFoundException();

    // Early binding: overload chosen at compile time
    public decimal CalculateCharge(double weight) => (decimal)weight * 50m;
    public decimal CalculateCharge(double weight, double distance) => CalculateCharge(weight) + (decimal)distance;
    public decimal CalculateCharge(double weight, double distance, decimal insuranceCharge)
        => CalculateCharge(weight, distance) + insuranceCharge;

    public (decimal Subtotal, decimal GstAmount, decimal FinalAmount) CalculateShipmentBill(decimal delivery, decimal insurance, decimal customs)
    {
        if (delivery < 0 || insurance < 0 || customs < 0) throw new ArgumentException("Charges cannot be negative.");
        decimal subtotal = delivery + insurance + customs, gst = subtotal * 0.18m;
        return (subtotal, gst, subtotal + gst);
    }

    public (int Total, int Delivered, int Pending, int Cancelled) GetShipmentStatistics()
    {
        int delivered = All.Count(s => s.DeliveryStatus == DeliveryStatus.Delivered);
        int cancelled = All.Count(s => s.DeliveryStatus == DeliveryStatus.Cancelled);
        return (count, delivered, count - delivered - cancelled, cancelled);
    }
}

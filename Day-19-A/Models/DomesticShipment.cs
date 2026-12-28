using CourierManagement.Interfaces;
namespace CourierManagement.Models;
public class DomesticShipment : Shipment
{
    public double Distance { get; }
    public string State { get; }
    public override string Type => "Domestic";

    public DomesticShipment(string id, string sender, string receiver, string source, string destination,
        double weight, double distance, string state) : base(id, sender, receiver, source, destination, weight)
        => (Distance, State) = (distance, state);

    public override decimal CalculateDeliveryCharge() => (decimal)Weight * 50m;

    public override void DisplayShipmentDetails()
    {
        base.DisplayShipmentDetails();
        Console.WriteLine($"Distance        : {Distance} km\nState           : {State}");
    }
}

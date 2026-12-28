using CourierManagement.Interfaces;
namespace CourierManagement.Models;
public class ExpressShipment : DomesticShipment, ITrackable, IDeliverable
{
    public string PriorityLevel { get; }
    public int ExpectedDeliveryHours { get; }
    public override string Type => "Express";
    public override decimal InsuranceCharge => 100m;

    public ExpressShipment(string id, string sender, string receiver, string source, string destination,
        double weight, double distance, string state, string priority, int hours)
        : base(id, sender, receiver, source, destination, weight, distance, state)
        => (PriorityLevel, ExpectedDeliveryHours) = (priority, hours);

    public override decimal CalculateDeliveryCharge() => base.CalculateDeliveryCharge() + 200m;

    public override void DisplayShipmentDetails()
    {
        base.DisplayShipmentDetails();
        Console.WriteLine($"Priority        : {PriorityLevel}\nExpected Hours  : {ExpectedDeliveryHours}");
    }

    public void TrackShipment() => Console.WriteLine(Tracking);
    public string GetCurrentLocation() => Tracking.CurrentLocation;
    public void DeliverShipment() => UpdateDeliveryStatus(DeliveryStatus.Delivered);
}

using CourierManagement.Interfaces;
namespace CourierManagement.Models;
public class InternationalShipment : Shipment, ITrackable, IInsurable, IDeliverable
{
    public string DestinationCountry { get; }
    public decimal CustomsCharge { get; }
    public decimal InternationalShippingCharge => (decimal)Weight * 500m;
    public override string Type => "International";
    public override decimal InsuranceCharge => 100m;

    public InternationalShipment(string id, string sender, string receiver, string source, string destination,
        double weight, string country, decimal customs) : base(id, sender, receiver, source, destination, weight)
        => (DestinationCountry, CustomsCharge) = (country, customs);

    public override decimal CalculateDeliveryCharge() => InternationalShippingCharge + CustomsCharge;

    public override void DisplayShipmentDetails()
    {
        base.DisplayShipmentDetails();
        Console.WriteLine($"Country         : {DestinationCountry}\nCustoms Charge  : Rs. {CustomsCharge}");
    }

    public void TrackShipment() => Console.WriteLine(Tracking);
    public string GetCurrentLocation() => Tracking.CurrentLocation;
    public decimal CalculateInsurance() => InsuranceCharge;
    public void DisplayInsuranceDetails() => Console.WriteLine($"Insurance: Rs. {CalculateInsurance()}");
    public void DeliverShipment() => UpdateDeliveryStatus(DeliveryStatus.Delivered);
}

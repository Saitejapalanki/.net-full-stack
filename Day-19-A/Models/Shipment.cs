using CourierManagement.Interfaces;
namespace CourierManagement.Models;
public enum DeliveryStatus { Booked, InTransit, OutForDelivery, Delivered, Cancelled }

public class Shipment
{
    public string ShipmentId { get; }
    public string SenderName { get; }
    public string ReceiverName { get; }
    public string Source { get; }
    public string Destination { get; }
    public double Weight { get; }
    public DateTime BookingDate { get; } = DateTime.Now;
    public DeliveryStatus DeliveryStatus { get; private set; } = DeliveryStatus.Booked;
    public TrackingDetails Tracking { get; private set; }
    public virtual string Type => "Standard";
    public virtual decimal InsuranceCharge => 0;

    public Shipment(string id, string sender, string receiver, string source, string destination, double weight)
    {
        (ShipmentId, SenderName, ReceiverName, Source, Destination, Weight) = (id, sender, receiver, source, destination, weight);
        Tracking = new TrackingDetails("TR-" + id, source, DeliveryStatus, DateTime.Now);
    }

    public virtual decimal CalculateDeliveryCharge() => 0;

    public virtual void DisplayShipmentDetails() => Console.WriteLine(
        $"\nShipment ID     : {ShipmentId}\nSender Name     : {SenderName}\nReceiver Name   : {ReceiverName}\n" +
        $"Shipment Type   : {Type}\nSource          : {Source}\nDestination     : {Destination}\n" +
        $"Package Weight  : {Weight} kg\nBooking Date    : {BookingDate:dd-MM-yyyy}\nDelivery Status : {DeliveryStatus}");

    public virtual void UpdateDeliveryStatus(DeliveryStatus status)
    {
        if (DeliveryStatus is DeliveryStatus.Delivered or DeliveryStatus.Cancelled)
            throw new InvalidOperationException($"A {DeliveryStatus} shipment cannot be changed.");
        DeliveryStatus = status;
        Tracking = Tracking with
        {
            DeliveryStatus = status,
            CurrentLocation = status == DeliveryStatus.Delivered ? Destination : Tracking.CurrentLocation,
            UpdatedDate = DateTime.Now
        };
    }
}

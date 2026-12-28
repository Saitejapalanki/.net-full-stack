using CourierManagement.Interfaces;
using CourierManagement.Models;
namespace CourierManagement.Services;

public class DeliveryService
{
    // Interface parameters give loose coupling
    public void Track(ITrackable item)
    {
        item.TrackShipment();
        Console.WriteLine("Current Location: " + item.GetCurrentLocation());
    }
    public void Deliver(IDeliverable item) => item.DeliverShipment();

    public void Update(Shipment shipment, DeliveryStatus status)
    {
        if (status == DeliveryStatus.Delivered && shipment is IDeliverable d) Deliver(d);
        else shipment.UpdateDeliveryStatus(status);
    }
}

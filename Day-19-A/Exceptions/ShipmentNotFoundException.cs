namespace CourierManagement.Exceptions;
public class ShipmentNotFoundException : Exception
{
    public ShipmentNotFoundException(string message = "Shipment not found. Please enter a valid shipment ID.") : base(message) { }
}

namespace CourierManagement.Exceptions;
public class InvalidDestinationException : Exception
{
    public InvalidDestinationException(string message = "Please provide a valid shipment destination.") : base(message) { }
}

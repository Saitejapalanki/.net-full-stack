namespace CourierManagement.Exceptions;
public class DeliveryLimitExceededException : Exception
{
    public DeliveryLimitExceededException(string message = "Daily shipment booking limit exceeded.") : base(message) { }
}

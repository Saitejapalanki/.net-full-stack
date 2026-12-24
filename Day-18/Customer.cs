namespace VehicleRentalSystem;

public class Customer
{
    private string customerPin;

    public string CustomerName { get; set; }
    public string CustomerEmail { get; set; }
    public string PhoneNumber { get; set; }
    public int Age { get; set; }
    public string City { get; set; }

    public string CustomerPin   // write-only
    {
        set
        {
            if (value != null && value.Length == 4 && value.All(c => c >= '0' && c <= '9'))
                customerPin = value;
            else
                Console.WriteLine("PIN must contain exactly four digits.");
        }
    }

    public bool HasPin => customerPin != null;
}

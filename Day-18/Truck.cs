namespace VehicleRentalSystem;

public class Truck : Vehicle
{
    public decimal LoadingCapacity { get; set; }
    public int NumberOfWheels { get; set; }
    public decimal MaximumLoad { get; set; }
    public override string ChargeName => "Loading Charge";

    public Truck(int vehicleId, string vehicleName, decimal price, decimal capacity, int wheels, decimal maxLoad)
        : base(vehicleId, vehicleName, price)
    {
        LoadingCapacity = capacity;
        NumberOfWheels = wheels;
        MaximumLoad = maxLoad;
    }

    public override decimal CalculateRental(int days) => base.CalculateRental(days) + 1000;

    public override void DisplayVehicleDetails()
    {
        base.DisplayVehicleDetails();
        Console.WriteLine($"Loading Capacity    : {LoadingCapacity} tonnes");
        Console.WriteLine($"Number of Wheels    : {NumberOfWheels}");
        Console.WriteLine($"Maximum Load        : {MaximumLoad} tonnes");
    }
}

namespace VehicleRentalSystem;

public class Bike : Vehicle
{
    public int EngineCapacity { get; set; }
    public bool HelmetAvailable { get; set; }
    public decimal Mileage { get; set; }
    public override string ChargeName => "Helmet Charge";

    public Bike(int vehicleId, string vehicleName, decimal price, int engine, bool helmet, decimal mileage)
        : base(vehicleId, vehicleName, price)
    {
        EngineCapacity = engine;
        HelmetAvailable = helmet;
        Mileage = mileage;
    }

    public override decimal CalculateRental(int days) => base.CalculateRental(days) + 100;

    public override void DisplayVehicleDetails()
    {
        base.DisplayVehicleDetails();
        Console.WriteLine($"Engine Capacity     : {EngineCapacity} cc");
        Console.WriteLine($"Helmet Available    : {(HelmetAvailable ? "Yes" : "No")}");
        Console.WriteLine($"Mileage             : {Mileage} km/l");
    }
}

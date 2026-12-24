namespace VehicleRentalSystem;

public class Car : Vehicle
{
    public int NumberOfSeats { get; set; }
    public string FuelType { get; set; }
    public bool IsACAvailable { get; set; }
    public override string ChargeName => "Insurance Charge";

    public Car(int vehicleId, string vehicleName, decimal price, int seats, string fuel, bool ac)
        : base(vehicleId, vehicleName, price)
    {
        NumberOfSeats = seats;
        FuelType = fuel;
        IsACAvailable = ac;
    }

    public Car(Car other) : base(other)
    {
        NumberOfSeats = other.NumberOfSeats;
        FuelType = other.FuelType;
        IsACAvailable = other.IsACAvailable;
    }

    public override decimal CalculateRental(int days) => base.CalculateRental(days) + 500;

    public override void DisplayVehicleDetails()
    {
        base.DisplayVehicleDetails();
        Console.WriteLine($"Number of Seats     : {NumberOfSeats}");
        Console.WriteLine($"Fuel Type           : {FuelType}");
        Console.WriteLine($"AC Available        : {(IsACAvailable ? "Yes" : "No")}");
    }
}

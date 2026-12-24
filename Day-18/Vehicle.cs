namespace VehicleRentalSystem;

public class Vehicle
{
    public const int GST_RATE = 18;
    public const int MAX_RENTAL_DAYS = 30;

    public static string companyName;
    public static int totalVehicles;
    public static int totalBookings;
    public static decimal totalRevenue;
    private static int nextId;

    private int vehicleId;
    private string registrationNumber = "NOT SET";
    private decimal rentalPricePerDay;
    private bool isAvailable;
    private readonly DateTime registrationDate;

    // vehicleName: the compiler creates the private field for this auto-property
    public string VehicleName { get; set; }
    public string VehicleColor { get; set; } = "White";
    public int VehicleId => vehicleId;
    public bool IsAvailable => isAvailable;

    public string RegistrationNumber
    {
        get => registrationNumber;
        init => registrationNumber = value;
    }

    public decimal RentalPricePerDay
    {
        get => rentalPricePerDay;
        set
        {
            if (value <= 0) Console.WriteLine("Rental price must be greater than zero.");
            else rentalPricePerDay = value;
        }
    }

    public virtual string ChargeName => "Additional Charge";

    static Vehicle()
    {
        companyName = "SpeedWheels Rentals";
        totalVehicles = 0;
        totalBookings = 0;
        totalRevenue = 0;
        nextId = RentalConfiguration.Create().FirstVehicleId;
        Console.WriteLine("[Static constructor] Vehicle class initialized.");
    }

    public Vehicle()
    {
        VehicleName = "Unknown";
        rentalPricePerDay = 500;
        isAvailable = true;
        registrationDate = DateTime.Now;
        totalVehicles++;   // the only increment: every chain ends here
        Console.WriteLine("  Vehicle() executed");
    }

    public Vehicle(int vehicleId, string vehicleName) : this()
    {
        this.vehicleId = vehicleId;
        VehicleName = vehicleName;
        if (vehicleId >= nextId) nextId = vehicleId + 1;
        Console.WriteLine("  Vehicle(id, name) executed");
    }

    public Vehicle(int vehicleId, string vehicleName, decimal rentalPricePerDay)
        : this(vehicleId, vehicleName)
    {
        this.RentalPricePerDay = rentalPricePerDay;
        Console.WriteLine("  Vehicle(id, name, price) executed");
    }

    // Copy constructor
    public Vehicle(Vehicle other) : this(NextId(), other.VehicleName, other.RentalPricePerDay)
    {
        VehicleColor = other.VehicleColor;
    }

    public static int NextId() => nextId++;

    public static void DisplayCompanyDetails() =>
        Console.WriteLine($"\nCompany: {companyName} | GST: {GST_RATE}% | Max rental: {MAX_RENTAL_DAYS} days");

    public static void DisplayStatistics() =>
        Console.WriteLine($"Total Vehicles: {totalVehicles}\nTotal Bookings: {totalBookings}\nTotal Revenue : Rs. {totalRevenue:0.##}");

    public static decimal CalculateGST(decimal amount) => amount * GST_RATE / 100;

    public static bool ValidateRentalDays(int days) => days >= 1 && days <= MAX_RENTAL_DAYS;

    public virtual void DisplayVehicleDetails()
    {
        Console.WriteLine("\n----------------------------------------");
        Console.WriteLine($"Vehicle ID          : {VehicleId}");
        Console.WriteLine($"Vehicle Name        : {VehicleName}");
        Console.WriteLine($"Vehicle Type        : {GetType().Name}");
        Console.WriteLine($"Colour              : {VehicleColor}");
        Console.WriteLine($"Registration Number : {RegistrationNumber}");
        Console.WriteLine($"Registered On       : {registrationDate:dd-MM-yyyy}");
        Console.WriteLine($"Rental Price/Day    : Rs. {RentalPricePerDay:0.##}");
        Console.WriteLine($"Availability        : {(IsAvailable ? "Available" : "Rented")}");
    }

    public bool RentVehicle()
    {
        if (!this.isAvailable) return false;
        this.isAvailable = false;
        return true;
    }

    public void ReturnVehicle() => isAvailable = true;

    public virtual decimal CalculateRental(int days) => RentalPricePerDay * days;

    public void UpdateRentalPrice(decimal price)
    {
        RentalPricePerDay = price;
        this.ShowCurrentPrice();   // current object method through this
    }

    private void ShowCurrentPrice() => Console.WriteLine($"{VehicleName} price per day: Rs. {RentalPricePerDay:0.##}");
}

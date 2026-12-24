namespace VehicleRentalSystem;

public class RentalService
{
    public List<Vehicle> Vehicles { get; } = new();
    public List<Customer> Customers { get; } = new();
    public List<Rental> Rentals { get; } = new();

    public Vehicle FindById(int id) => Vehicles.Find(v => v.VehicleId == id);

    // Named arguments
    public Customer RegisterCustomer(string customerName, string email, string phoneNumber, int age, string city)
    {
        Customer customer = new Customer
        {
            CustomerName = customerName, CustomerEmail = email,
            PhoneNumber = phoneNumber, Age = age, City = city
        };
        Customers.Add(customer);
        Console.WriteLine($"Registered: {customerName}, {age}, {city}, {email}, {phoneNumber}");
        return customer;
    }

    // params
    public static decimal CalculateTotalAdditionalCharges(params decimal[] charges)
    {
        decimal total = 0;
        foreach (decimal charge in charges) total += charge;
        return total;
    }

    // out
    public static void CalculateRentalBill(decimal pricePerDay, int days,
        out decimal baseAmount, out decimal gstAmount, out decimal finalAmount)
    {
        baseAmount = pricePerDay * days;
        gstAmount = Vehicle.CalculateGST(baseAmount);
        finalAmount = baseAmount + gstAmount;
    }

    // in
    public static void DisplayRentalPrice(in decimal price)
    {
        // price = 0;  // Uncomment to see error CS8331: an 'in' parameter is read-only
        Console.WriteLine($"Rental Price: Rs. {price:0.##}");
    }

    // Optional parameters
    public Rental BookVehicle(int vehicleId, string customerName, int rentalDays = 1,
        bool insuranceRequired = false, decimal discountPercentage = 0)
    {
        Vehicle vehicle = FindById(vehicleId);
        if (vehicle == null) { Console.WriteLine("Vehicle not found."); return null; }
        if (!Vehicle.ValidateRentalDays(rentalDays))
        { Console.WriteLine($"Days must be 1 to {Vehicle.MAX_RENTAL_DAYS}."); return null; }
        if (discountPercentage < 0 || discountPercentage > 100)
        { Console.WriteLine("Discount must be 0 to 100."); return null; }
        if (!vehicle.RentVehicle()) { Console.WriteLine("Vehicle is not available."); return null; }

        Rental rental = new Rental
        {
            BookingId = RentalConfiguration.Create().FirstBookingId + Rentals.Count,
            CustomerName = customerName,
            Vehicle = vehicle,
            RentalDays = rentalDays,
            PricePerDay = vehicle.RentalPricePerDay,
            ExtraCharge = vehicle.CalculateRental(rentalDays) - vehicle.RentalPricePerDay * rentalDays,
            InsuranceAmount = CalculateTotalAdditionalCharges(insuranceRequired ? 300m : 0m),
            DiscountPercentage = discountPercentage
        };
        Rentals.Add(rental);
        Vehicle.totalBookings++;
        Vehicle.totalRevenue += rental.FinalAmount;
        rental.DisplayInvoice();
        Console.WriteLine("Vehicle Booked Successfully!");
        return rental;
    }

    public bool ReturnVehicle(int vehicleId)
    {
        Rental rental = Rentals.Find(r => r.Vehicle.VehicleId == vehicleId && !r.IsReturned);
        if (rental == null) return false;
        rental.Vehicle.ReturnVehicle();
        rental.IsReturned = true;
        return true;
    }

    // Overloading: number of parameters (static)
    public static decimal CalculateBill(decimal price) => price;
    public static decimal CalculateBill(decimal price, int days) => price * days;
    public static decimal CalculateBill(decimal price, int days, decimal discount) =>
        CalculateBill(price, days) * (100 - discount) / 100;

    // Overloading: data types (non-static)
    public void SearchVehicle(int vehicleId) => Show(Vehicles.FindAll(v => v.VehicleId == vehicleId));
    public void SearchVehicle(string vehicleName) => Show(Vehicles.FindAll(
        v => v.VehicleName.Contains(vehicleName, StringComparison.OrdinalIgnoreCase)));
    public void SearchVehicle(decimal maximumRentalPrice) =>
        Show(Vehicles.FindAll(v => v.RentalPricePerDay <= maximumRentalPrice));

    // Overloading: order of parameters
    public void DisplayBooking(int bookingId, string customerName) =>
        Console.WriteLine($"Booking {bookingId} belongs to {customerName}");
    public void DisplayBooking(string customerName, int bookingId) =>
        Console.WriteLine($"{customerName} holds booking {bookingId}");

    public void Show(List<Vehicle> list)
    {
        if (list.Count == 0) Console.WriteLine("No vehicles found.");
        foreach (Vehicle v in list) v.DisplayVehicleDetails();   // runtime polymorphism
    }
}

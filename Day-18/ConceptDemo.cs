namespace VehicleRentalSystem;

public static class ConceptDemo
{
    public static void Run(RentalService service)
    {
        Console.WriteLine("\n--- Constructors, static and instance fields ---");
        Vehicle sample = new Vehicle();   // counted in totalVehicles, not added to the fleet
        sample.DisplayVehicleDetails();
        Car original = (Car)service.FindById(101);
        Car copy = new Car(original) { RegistrationNumber = "AP39CP0001" };
        service.Vehicles.Add(copy);
        // copy.RegistrationNumber = "X";  // error: init-only
        copy.UpdateRentalPrice(1600);
        copy.UpdateRentalPrice(-5);       // rejected
        Console.WriteLine($"Instance copies: original Rs. {original.RentalPricePerDay}, copy Rs. {copy.RentalPricePerDay}");
        Console.WriteLine($"Shared static value: Vehicle.totalVehicles = {Vehicle.totalVehicles}");

        Console.WriteLine("\n--- Implicit casting ---");
        byte b = 10; int i = b; long l = i; double d = i; char c = 'A'; int code = c;
        Console.WriteLine($"byte {b} -> int {i}; int {i} -> long {l}; int {i} -> double {d}; char {c} -> int {code}");

        Console.WriteLine("\n--- Explicit casting ---");
        double x = 99.99; decimal m = 45.75m; long big = 3_000_000_000L; int n = 66;
        Console.WriteLine($"double {x} -> int {(int)x}; decimal {m} -> int {(int)m}");
        Console.WriteLine($"long {big} -> int {unchecked((int)big)} (data loss); int {n} -> char {(char)n}");

        Console.WriteLine("\n--- Upcasting and downcasting ---");
        foreach (int id in new[] { 101, 103, 105 })
        {
            Vehicle v = service.FindById(id);   // subclass object, Vehicle reference
            Console.WriteLine($"{v.VehicleName}: 2 days = Rs. {v.CalculateRental(2)}");
            if (v is Car car) Console.WriteLine($"  Car seats: {car.NumberOfSeats}");
            else if (v is Bike bike) Console.WriteLine($"  Bike engine: {bike.EngineCapacity} cc");
            else if (v is Truck truck) Console.WriteLine($"  Truck wheels: {truck.NumberOfWheels}");
        }
        if (service.FindById(103) is not Car)
            Console.WriteLine("Invalid downcast Bike -> Car prevented.");

        Console.WriteLine("\n--- Method parameters ---");
        RentalService.CalculateRentalBill(1000, 5, out decimal baseAmt, out decimal gst, out decimal total);
        Console.WriteLine($"Base Rs. {baseAmt}, GST Rs. {gst}, Final Rs. {total}");
        decimal price = 1500;
        RentalService.DisplayRentalPrice(in price);
        service.RegisterCustomer(city: "Vijayawada", customerName: "Sita Devi", age: 26,
            phoneNumber: "9000000001", email: "sita@example.com");
        service.RegisterCustomer(email: "arun@example.com", age: 31, customerName: "Arun Rao",
            city: "Guntur", phoneNumber: "9000000002");
        Console.WriteLine($"params 0: {RentalService.CalculateTotalAdditionalCharges()}");
        Console.WriteLine($"params 2: {RentalService.CalculateTotalAdditionalCharges(100, 500)}");
        Console.WriteLine($"params 3: {RentalService.CalculateTotalAdditionalCharges(100, 500, 200)}");
        Console.WriteLine($"params 5: {RentalService.CalculateTotalAdditionalCharges(100, 500, 200, 50, 75)}");

        Console.WriteLine("\n--- Optional parameters ---");
        service.BookVehicle(102, "Sita Devi");
        service.BookVehicle(104, "Arun Rao", 3, true, 5);
        service.BookVehicle(106, "Sita Devi", discountPercentage: 10, rentalDays: 2);
        foreach (int id in new[] { 102, 104, 106 }) service.ReturnVehicle(id);

        Console.WriteLine("\n--- Overloading ---");
        Console.WriteLine(RentalService.CalculateBill(1000));
        Console.WriteLine(RentalService.CalculateBill(1000, 3));
        Console.WriteLine(RentalService.CalculateBill(1000, 3, 10));
        service.SearchVehicle(101);
        service.SearchVehicle("activa");
        service.SearchVehicle(600m);
        service.DisplayBooking(1001, "Sita Devi");
        service.DisplayBooking("Sita Devi", 1001);
    }
}

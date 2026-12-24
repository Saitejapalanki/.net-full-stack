using static VehicleRentalSystem.InputHelper;

namespace VehicleRentalSystem;

public class Program
{
    private static readonly RentalService service = new();

    public static void Main()
    {
        SeedVehicles();
        Vehicle.DisplayCompanyDetails();
        if (ReadYesNo("Run the concept demonstration first?")) ConceptDemo.Run(service);

        while (true)
        {
            Console.WriteLine("\n===== VEHICLE RENTAL MANAGEMENT =====");
            Console.WriteLine("1. Add Vehicle\n2. Display All Vehicles\n3. Display Available Vehicles");
            Console.WriteLine("4. Register Customer\n5. Search Vehicle\n6. Book Vehicle\n7. Return Vehicle");
            Console.WriteLine("8. Calculate Rental Bill\n9. Display Booking History");
            Console.WriteLine("10. Display Company Statistics\n11. Exit");

            switch (ReadInt("Enter your choice: ", 1, 11))
            {
                case 1: AddVehicle(); break;
                case 2: service.Show(service.Vehicles); break;
                case 3: service.Show(service.Vehicles.FindAll(v => v.IsAvailable)); break;
                case 4: RegisterCustomer(); break;
                case 5: Search(); break;
                case 6: Book(); break;
                case 7:
                    Console.WriteLine(service.ReturnVehicle(ReadInt("Vehicle ID: "))
                        ? "Vehicle returned." : "No active booking for that ID.");
                    break;
                case 8: CalculateBill(); break;
                case 9:
                    if (service.Rentals.Count == 0) Console.WriteLine("No bookings yet.");
                    foreach (Rental r in service.Rentals)
                    {
                        r.DisplayInvoice();
                        Console.WriteLine($"Status              : {(r.IsReturned ? "Returned" : "Active")}");
                    }
                    break;
                case 10: Vehicle.DisplayStatistics(); break;
                case 11: return;
            }
        }
    }

    private static void SeedVehicles()
    {
        service.Vehicles.AddRange(new Vehicle[]
        {
            new Car(101, "Hyundai Creta", 1500, 5, "Petrol", true) { RegistrationNumber = "AP39AB1234" },
            new Car(102, "Maruti Swift", 1200, 5, "Diesel", true) { RegistrationNumber = "AP39CD5678" },
            new Bike(103, "Honda Activa", 500, 110, true, 45) { RegistrationNumber = "AP16EF1111" },
            new Bike(104, "Royal Enfield Classic", 900, 350, true, 35) { RegistrationNumber = "AP16GH2222" },
            new Truck(105, "Tata 407", 3000, 2.5m, 6, 3) { RegistrationNumber = "AP07IJ3333" },
            new Truck(106, "Ashok Leyland Dost", 2500, 1.25m, 4, 1.5m) { RegistrationNumber = "AP07KL4444" }
        });
    }

    private static void AddVehicle()
    {
        int type = ReadInt("Type (1-Car, 2-Bike, 3-Truck): ", 1, 3);
        string name = ReadText("Name: ");
        string number = ReadText("Registration number: ");
        string colour = ReadText("Colour: ");
        decimal price = ReadDecimal("Price per day: ");
        Vehicle vehicle;
        if (type == 1)
            vehicle = new Car(Vehicle.NextId(), name, price, ReadInt("Seats: "), ReadText("Fuel type: "),
                ReadYesNo("AC available?")) { RegistrationNumber = number };
        else if (type == 2)
            vehicle = new Bike(Vehicle.NextId(), name, price, ReadInt("Engine cc: "),
                ReadYesNo("Helmet available?"), ReadDecimal("Mileage: ")) { RegistrationNumber = number };
        else
            vehicle = new Truck(Vehicle.NextId(), name, price, ReadDecimal("Loading capacity (t): "),
                ReadInt("Wheels: "), ReadDecimal("Maximum load (t): ")) { RegistrationNumber = number };
        vehicle.VehicleColor = colour;
        service.Vehicles.Add(vehicle);
        Console.WriteLine($"Added vehicle ID {vehicle.VehicleId}.");
    }

    private static void RegisterCustomer()
    {
        Customer customer = service.RegisterCustomer(
            customerName: ReadText("Name: "), email: ReadText("Email: "),
            phoneNumber: ReadText("Phone: "), age: ReadInt("Age: ", 18, 100), city: ReadText("City: "));
        do { customer.CustomerPin = ReadHidden("4-digit PIN: "); } while (!customer.HasPin);
    }

    private static void Search()
    {
        int by = ReadInt("Search by (1-ID, 2-Name, 3-Max price): ", 1, 3);
        if (by == 1) service.SearchVehicle(ReadInt("ID: "));
        else if (by == 2) service.SearchVehicle(ReadText("Name: "));
        else service.SearchVehicle(ReadDecimal("Maximum price: "));
    }

    private static void Book()
    {
        service.BookVehicle(
            ReadInt("Vehicle ID: "),
            ReadText("Customer name: "),
            ReadInt("Rental days: ", 1, Vehicle.MAX_RENTAL_DAYS),
            ReadYesNo("Optional insurance (Rs. 300)?"),
            ReadDecimal("Discount %: ", 0, 100));
    }

    private static void CalculateBill()
    {
        Vehicle vehicle = service.FindById(ReadInt("Vehicle ID: "));
        if (vehicle == null) { Console.WriteLine("Vehicle not found."); return; }
        int days = ReadInt("Rental days: ", 1, Vehicle.MAX_RENTAL_DAYS);
        decimal price = vehicle.RentalPricePerDay;
        RentalService.DisplayRentalPrice(in price);
        decimal amount = vehicle.CalculateRental(days);
        decimal gst = Vehicle.CalculateGST(amount);
        Console.WriteLine($"Amount with {vehicle.ChargeName}: Rs. {amount:0.##}");
        Console.WriteLine($"GST: Rs. {gst:0.##}\nEstimated total: Rs. {amount + gst:0.##}");
    }
}

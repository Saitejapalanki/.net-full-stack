namespace VehicleRentalSystem;

public class RentalConfiguration
{
    public int FirstVehicleId { get; } = 101;
    public int FirstBookingId { get; } = 1001;

    private RentalConfiguration() { }

    public static RentalConfiguration Create() => new RentalConfiguration();
}

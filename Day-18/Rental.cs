namespace VehicleRentalSystem;

public class Rental
{
    public int BookingId { get; init; }
    public string CustomerName { get; init; }
    public Vehicle Vehicle { get; init; }
    public int RentalDays { get; init; }
    public decimal InsuranceAmount { get; init; }
    public decimal DiscountPercentage { get; init; }
    public decimal PricePerDay { get; init; }   // price at booking time
    public decimal ExtraCharge { get; init; }
    public bool IsReturned { get; set; }

    public decimal TotalRentalAmount => PricePerDay * RentalDays;
    public decimal Subtotal => TotalRentalAmount + ExtraCharge + InsuranceAmount;
    public decimal Discount => Subtotal * DiscountPercentage / 100;
    public decimal TaxableAmount => Subtotal - Discount;
    public decimal GSTAmount => VehicleRentalSystem.Vehicle.CalculateGST(TaxableAmount);
    public decimal FinalAmount => TaxableAmount + GSTAmount;

    public void DisplayInvoice()
    {
        Console.WriteLine("\n========== RENTAL INVOICE ==========");
        Console.WriteLine($"Booking ID          : {BookingId}");
        Console.WriteLine($"Customer Name       : {CustomerName}");
        Console.WriteLine($"Vehicle Name        : {Vehicle.VehicleName}");
        Console.WriteLine($"Rental Days         : {RentalDays}");
        Console.WriteLine($"Base Rental Amount  : Rs. {TotalRentalAmount:0.##}");
        Console.WriteLine($"{Vehicle.ChargeName,-20}: Rs. {ExtraCharge:0.##}");
        if (InsuranceAmount > 0)
            Console.WriteLine($"Optional Insurance  : Rs. {InsuranceAmount:0.##}");
        Console.WriteLine($"Subtotal            : Rs. {Subtotal:0.##}");
        Console.WriteLine($"Discount ({DiscountPercentage:0.##}%)      : Rs. {Discount:0.##}");
        Console.WriteLine($"Taxable Amount      : Rs. {TaxableAmount:0.##}");
        Console.WriteLine($"GST (18%)           : Rs. {GSTAmount:0.##}");
        Console.WriteLine($"Final Rental Amount : Rs. {FinalAmount:0.##}");
    }
}

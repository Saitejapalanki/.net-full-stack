using CourierManagement.Interfaces;
namespace CourierManagement.Models;
public record TrackingDetails(string TrackingId, string CurrentLocation, DeliveryStatus DeliveryStatus, DateTime UpdatedDate);

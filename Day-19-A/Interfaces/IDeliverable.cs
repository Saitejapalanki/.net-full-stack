using CourierManagement.Models;
namespace CourierManagement.Interfaces;
public interface IDeliverable { void DeliverShipment(); void UpdateDeliveryStatus(DeliveryStatus status); }

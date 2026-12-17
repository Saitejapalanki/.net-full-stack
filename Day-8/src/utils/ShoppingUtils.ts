export namespace ShoppingUtils {
  export function calculateDiscount(subtotal: number, couponCode: string): number {
    if (subtotal < 0) {
      throw new Error("Subtotal cannot be negative.");
    }

    const normalizedCode = couponCode.trim().toUpperCase();
    const discountRate = normalizedCode === "SAVE10" ? 0.10
      : normalizedCode === "SAVE20" ? 0.20
      : 0;

    return Number((subtotal * discountRate).toFixed(2));
  }

  export function calculateTotal(unitPrice: number, quantity: number): number {
    if (unitPrice < 0 || !Number.isInteger(quantity) || quantity <= 0) {
      throw new Error("Invalid price or quantity.");
    }
    return Number((unitPrice * quantity).toFixed(2));
  }

  export function generateOrderId(): string {
    const timestamp = Date.now().toString(36).toUpperCase();
    const randomPart = Math.floor(Math.random() * 10000).toString().padStart(4, "0");
    return `ORD-${timestamp}-${randomPart}`;
  }
}
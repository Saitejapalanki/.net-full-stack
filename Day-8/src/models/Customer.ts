import { User } from "./User";
import { Product } from "./Product";
import { ShoppingUtils } from "../utils/ShoppingUtils";

export interface Order {
  orderId: string;
  customerId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  total: number;
  couponCode?: string;
}

export class Customer extends User {
  protected orderHistory: Order[] = [];

  constructor(userId: number, name: string, email: string) {
    super(userId, name, email);
  }

  public displayRole(): void {
    console.log(`${this.name} has the role: Customer`);
  }

  public viewProducts(products: Product[]): void {
    console.log("\nAvailable products:");
    if (products.length === 0) {
      console.log("No products available.");
      return;
    }
    products.forEach((product) => console.log(product.getDetails()));
  }

  public placeOrder(productName: string): Order;
  public placeOrder(productName: string, quantity: number): Order;
  public placeOrder(productName: string, quantity: number, couponCode: string): Order;
  public placeOrder(
    productName: string,
    quantity: number = 1,
    couponCode?: string
  ): Order {
    if (!productName.trim()) {
      throw new Error("Product name cannot be empty.");
    }
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error("Quantity must be a positive integer.");
    }

    const unitPrice = this.findProductPrice(productName);
    const subtotal = ShoppingUtils.calculateTotal(unitPrice, quantity);
    const discount = couponCode
      ? ShoppingUtils.calculateDiscount(subtotal, couponCode)
      : 0;
    const total = subtotal - discount;

    const order: Order = {
      orderId: ShoppingUtils.generateOrderId(),
      customerId: this.userId,
      productName,
      quantity,
      unitPrice,
      discount,
      total,
      ...(couponCode ? { couponCode } : {})
    };

    this.orderHistory.push(order);
    console.log("\nOrder placed successfully!");
    console.log(`Order ID: ${order.orderId}`);
    console.log(`Product: ${productName}`);
    console.log(`Quantity: ${quantity}`);
    console.log(`Subtotal: $${subtotal.toFixed(2)}`);
    console.log(`Discount: $${discount.toFixed(2)}`);
    console.log(`Total: $${total.toFixed(2)}`);
    if (couponCode) console.log(`Coupon: ${couponCode}`);
    return order;
  }

  public getOrderHistory(): Order[] {
    return [...this.orderHistory];
  }

  private findProductPrice(productName: string): number {
    const product = Customer.catalog.find(
      (item) => item.productName.toLowerCase() === productName.toLowerCase()
    );
    if (!product) {
      throw new Error(`Product "${productName}" was not found in the catalog.`);
    }
    return product.price;
  }

  private static catalog: Product[] = [];

  public static setCatalog(products: Product[]): void {
    Customer.catalog = products;
  }
}
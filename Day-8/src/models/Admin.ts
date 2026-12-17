import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";

export class Admin extends User implements ProductOperations {
  private products: Product[] = [];

  constructor(userId: number, name: string, email: string) {
    super(userId, name, email);
  }

  public displayRole(): void {
    console.log(`${this.name} has the role: Administrator`);
  }

  public addProduct(product: Product): void {
    if (this.products.some((item) => item.productId === product.productId)) {
      throw new Error(`Product ID ${product.productId} already exists.`);
    }
    this.products.push(product);
    console.log(`Added product: ${product.productName}`);
  }

  public updateProduct(productId: number, updatedName: string, updatedPrice: number): void {
    const product = this.products.find((item) => item.productId === productId);
    if (!product) {
      console.log(`Product ID ${productId} was not found.`);
      return;
    }
    product.productName = updatedName;
    product.price = updatedPrice;
    console.log(`Updated product ID ${productId}.`);
  }

  public deleteProduct(productId: number): void {
    const initialLength = this.products.length;
    this.products = this.products.filter((item) => item.productId !== productId);
    console.log(
      initialLength === this.products.length
        ? `Product ID ${productId} was not found.`
        : `Deleted product ID ${productId}.`
    );
  }

  public getProducts(): Product[] {
    return [...this.products];
  }

  public getProductCount(): number {
    return this.products.length;
  }
}
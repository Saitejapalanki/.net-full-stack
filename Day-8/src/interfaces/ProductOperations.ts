import { Product } from "../models/Product";

export interface ProductOperations {
  addProduct(product: Product): void;
  updateProduct(productId: number, updatedName: string, updatedPrice: number): void;
  deleteProduct(productId: number): void;
}
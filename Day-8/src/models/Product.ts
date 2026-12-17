export class Product {
  private _productId: number;
  private _productName: string;
  private _price: number;

  constructor(productId: number, productName: string, price: number) {
    this._productId = productId;
    this._productName = productName;
    this.price = price;
  }

  public get productId(): number {
    return this._productId;
  }

  public get productName(): string {
    return this._productName;
  }

  public set productName(value: string) {
    if (value.trim().length === 0) {
      throw new Error("Product name cannot be empty.");
    }
    this._productName = value;
  }

  public get price(): number {
    return this._price;
  }

  public set price(value: number) {
    if (!Number.isFinite(value) || value < 0) {
      throw new Error("Product price must be a valid non-negative number.");
    }
    this._price = value;
  }

  public getDetails(): string {
    return `ID: ${this._productId} | ${this._productName} | $${this._price.toFixed(2)}`;
  }
}
import { Admin } from "./models/Admin";
import { Customer, Order } from "./models/Customer";
import { Product } from "./models/Product";
import { Storage } from "./generics/Storage";

function runShoppingApplication(): void {
  console.log("========== ONLINE SHOPPING MANAGEMENT SYSTEM ==========");

  const admin = new Admin(1, "Sai Admin", "admin@shop.com");
  const customer = new Customer(101, "Sai Teja", "customer@shop.com");

  admin.login();
  admin.displayRole();
  customer.login();
  customer.displayRole();

  // Admin product management
  console.log("\n--- ADMIN: PRODUCT MANAGEMENT ---");
  admin.addProduct(new Product(1, "Laptop", 75000));
  admin.addProduct(new Product(2, "Headphones", 2500));
  admin.addProduct(new Product(3, "Keyboard", 1500));

  admin.updateProduct(3, "Mechanical Keyboard", 2200);
  admin.deleteProduct(2);

  const products = admin.getProducts();
  Customer.setCatalog(products);

  // Customer product browsing
  console.log("\n--- CUSTOMER: BROWSE PRODUCTS ---");
  customer.viewProducts(products);

  // Method overloading: all three supported call formats
  console.log("\n--- CUSTOMER: PLACE ORDERS ---");
  const firstOrder = customer.placeOrder("Laptop");
  const secondOrder = customer.placeOrder("Mechanical Keyboard", 2);
  const thirdOrder = customer.placeOrder("Laptop", 1, "SAVE10");

  // Generic storage used for three different data types
  console.log("\n--- GENERIC STORAGE ---");
  const productStorage = new Storage<Product>();
  products.forEach((product) => productStorage.addItem(product));

  const customerStorage = new Storage<Customer>();
  customerStorage.addItem(customer);

  const orderStorage = new Storage<Order>();
  [firstOrder, secondOrder, thirdOrder].forEach((order) => orderStorage.addItem(order));

  console.log(`Products stored: ${productStorage.getAllItems().length}`);
  console.log(`Customers stored: ${customerStorage.getAllItems().length}`);
  console.log(`Orders stored: ${orderStorage.getAllItems().length}`);
  console.log(`First stored product: ${productStorage.getItem(0).productName}`);
  console.log(`First stored customer: ${customerStorage.getItem(0).name}`);
  console.log(`First stored order: ${orderStorage.getItem(0).orderId}`);

  // Access-specifier demonstration:
  // public members (e.g. customer.name) are accessible here.
  // protected orderHistory is available in Customer and subclasses, not here.
  // private Product fields are accessed through public getters/setters.
  console.log("\n--- ACCESS SPECIFIERS / ENCAPSULATION ---");
  console.log(`Public customer name: ${customer.name}`);
  console.log(`Product name through getter: ${products[0].productName}`);
  products[0].price = 74000; // Validated public setter
  console.log(`Updated product price through setter: $${products[0].price}`);

  console.log("\n========== APPLICATION COMPLETED ==========");
}

try {
  runShoppingApplication();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Application error: ${message}`);
}
import Employee, { EmployeeContact } from "./models/Employee";
import Department, { DepartmentInfo } from "./models/Department";
import Manager from "./models/Manager";
import EmployeeService from "./services/EmployeeService";

console.log("\n===== EMPLOYEE MANAGEMENT APPLICATION =====\n");

// Primitive types, arrays, objects, interfaces and optional properties
const companyName: string = "Tech Solutions";
const financialYear: number = 2026;
const isHiring: boolean = true;
const defaultSkills: string[] = ["TypeScript", "Node.js"];

const departmentInfo: DepartmentInfo = {
  departmentId: 101,
  departmentName: "Engineering",
  location: "Hyderabad"
};
const department = new Department(departmentInfo);

const contact: EmployeeContact = {
  phone: "9876543210",
  address: "Hyderabad"
};

console.log(`Company: ${companyName}`);
console.log(`Financial year: ${financialYear}`);
console.log(`Currently hiring: ${isHiring}`);
console.log(`Department: ${department.display()}`);
console.log(`Default skills: ${defaultSkills.join(", ")}\n`);

const employeeService = new EmployeeService();

const employee1 = new Employee(
  "EMP101", "Sai Teja", "saiteja@example.com", 45000,
  ["TypeScript", "JavaScript"], "Active", contact
);

const employee2 = new Employee(
  "EMP102", "Ananya", "ananya@example.com", 52000,
  ["Testing", "SQL"]
);

const manager = new Manager(
  "MGR001", "Ravi Kumar", "ravi@example.com", 85000, 6
);

employeeService.addEmployee(employee1);
employeeService.addEmployee(employee2);
employeeService.addEmployee(manager);

console.log("\n----- Employee List -----");
employeeService.listEmployees().forEach(employee => {
  console.log(employee.getDetails());
});

console.log("\n----- Update Salary -----");
employeeService.updateSalary("EMP101", 50000);

console.log("\n----- Search Employee (union type: string | number) -----");
const searchId: string | number = "EMP102";
const foundEmployee = employeeService.findEmployee(searchId);
console.log(foundEmployee ? foundEmployee.getDetails() : "Employee not found.");

console.log("\n----- Manager Details -----");
console.log(manager.getManagerDetails());

console.log("\nTotal monthly payroll: ₹" + employeeService.getTotalPayroll());

// Function parameter and return types
function showEmployeeCount(count: number): string {
  return `Total employees: ${count}`;
}
console.log(showEmployeeCount(employeeService.listEmployees().length));

// Property decorator validation demonstration
console.log("\n----- Required Property Validation -----");
try {
  const invalidEmployee = new Employee("", "Test User", "test@example.com", 30000);
  console.log(invalidEmployee);
} catch (error) {
  console.log(`Validation error: ${(error as Error).message}`);
}

console.log("\n===== APPLICATION COMPLETED =====");
import Employee from "../models/Employee";
import { LogMethod } from "../decorators/LogMethod";

export type EmployeeSearch = string | number;

export class EmployeeService {
  private employees: Employee[] = [];

  @LogMethod
  public addEmployee(employee: Employee): void {
    const exists = this.employees.some(item => item.employeeId === employee.employeeId);
    if (exists) {
      console.log(`Employee ${employee.employeeId} already exists.`);
      return;
    }
    this.employees.push(employee);
    console.log(`Employee ${employee.name} added successfully.`);
  }

  @LogMethod
  public updateSalary(employeeId: string, newSalary: number): boolean {
    const employee = this.employees.find(item => item.employeeId === employeeId);
    if (!employee) {
      console.log(`Employee ${employeeId} was not found.`);
      return false;
    }
    if (newSalary <= 0) {
      console.log("Salary must be greater than zero.");
      return false;
    }
    employee.salary = newSalary;
    console.log(`Salary updated for ${employee.name}: ₹${newSalary}`);
    return true;
  }

  public findEmployee(search: EmployeeSearch): Employee | undefined {
    return this.employees.find(employee =>
      typeof search === "number"
        ? employee.employeeId === String(search)
        : employee.employeeId === search || employee.name.toLowerCase() === search.toLowerCase()
    );
  }

  public listEmployees(): Employee[] {
    return [...this.employees];
  }

  public getTotalPayroll(): number {
    return this.employees.reduce((total, employee) => total + employee.salary, 0);
  }
}

export default EmployeeService;
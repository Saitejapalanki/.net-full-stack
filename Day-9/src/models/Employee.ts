import { LogClass } from "../decorators/LogClass";
import { Required } from "../decorators/Required";

export type EmploymentStatus = "Active" | "On Leave" | "Resigned";

export interface EmployeeContact {
  phone?: string;
  address?: string;
}

@LogClass
export class Employee {
  @Required
  public employeeId: string;

  @Required
  public name: string;

  @Required
  public email: string;

  public salary: number;
  public isActive: boolean;
  public skills: string[];
  public status: EmploymentStatus;
  public contact: EmployeeContact;

  constructor(
    employeeId: string,
    name: string,
    email: string,
    salary: number,
    skills: string[] = [],
    status: EmploymentStatus = "Active",
    contact: EmployeeContact = {}
  ) {
    this.employeeId = employeeId;
    this.name = name;
    this.email = email;
    this.salary = salary;
    this.isActive = true;
    this.skills = skills;
    this.status = status;
    this.contact = contact;
  }

  public getDetails(): string {
    return `${this.employeeId} | ${this.name} | ${this.email} | ₹${this.salary} | ${this.status}`;
  }
}

export default Employee;
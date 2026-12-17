import Employee from "./Employee";

export class Manager extends Employee {
  constructor(
    employeeId: string,
    name: string,
    email: string,
    salary: number,
    public teamSize: number
  ) {
    super(employeeId, name, email, salary, ["Leadership", "Planning"]);
  }

  public getManagerDetails(): string {
    return `${this.getDetails()} | Team size: ${this.teamSize}`;
  }
}

export default Manager;
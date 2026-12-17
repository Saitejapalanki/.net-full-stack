export interface DepartmentInfo {
  departmentId: number;
  departmentName: string;
  location?: string;
}

export class Department {
  constructor(public info: DepartmentInfo) {}

  public display(): string {
    return `${this.info.departmentName} (ID: ${this.info.departmentId}) - ${this.info.location ?? "Location not set"}`;
  }
}

export default Department;
import { Injectable, signal } from '@angular/core';
import { Employee } from '../models/employee.model';
import { Task } from '../models/task.model';

/** Static data service (no backend required). */
@Injectable({ providedIn: 'root' })
export class EmployeeService {
  readonly employees = signal<Employee[]>([
    { id: 101, name: 'Rahul Verma', email: 'rahul.verma@company.com', department: 'Engineering', designation: 'Software Engineer', phone: '9876500001', joiningDate: '2022-03-14' },
    { id: 102, name: 'Priya Sharma', email: 'employee@gmail.com', department: 'Engineering', designation: 'Frontend Developer', phone: '9876500002', joiningDate: '2022-07-01' },
    { id: 103, name: 'Arjun Reddy', email: 'arjun.reddy@company.com', department: 'HR', designation: 'HR Executive', phone: '9876500003', joiningDate: '2021-11-20' },
    { id: 104, name: 'Divya Nair', email: 'divya.nair@company.com', department: 'Finance', designation: 'Accountant', phone: '9876500004', joiningDate: '2023-01-09' },
    { id: 105, name: 'Kiran Kumar', email: 'kiran.kumar@company.com', department: 'Marketing', designation: 'Marketing Lead', phone: '9876500005', joiningDate: '2020-05-18' },
    { id: 106, name: 'Meena Iyer', email: 'meena.iyer@company.com', department: 'Engineering', designation: 'QA Engineer', phone: '9876500006', joiningDate: '2023-06-12' },
  ]);

  /** Tasks assigned to the logged-in employee (Priya Sharma, id 102). */
  private readonly tasks: Task[] = [
    { id: 1, title: 'Build login page', description: 'Create the login form with validation', dueDate: '2026-12-20', status: 'Completed' },
    { id: 2, title: 'Implement route guards', description: 'Protect admin and employee routes', dueDate: '2026-12-22', status: 'In Progress' },
    { id: 3, title: 'Design dashboard UI', description: 'Bootstrap cards and tables', dueDate: '2026-12-24', status: 'In Progress' },
    { id: 4, title: 'Write unit tests', description: 'Cover services and guards', dueDate: '2026-12-28', status: 'Pending' },
    { id: 5, title: 'Prepare release notes', description: 'Document the sprint changes', dueDate: '2026-12-30', status: 'Pending' },
  ];

  getTasks(): Task[] {
    return this.tasks;
  }

  getEmployeeByEmail(email: string): Employee | undefined {
    return this.employees().find((e) => e.email === email);
  }

  add(employee: Omit<Employee, 'id'>): void {
    const nextId = Math.max(0, ...this.employees().map((e) => e.id)) + 1;
    this.employees.update((list) => [...list, { ...employee, id: nextId }]);
  }

  update(updated: Employee): void {
    this.employees.update((list) => list.map((e) => (e.id === updated.id ? updated : e)));
  }

  delete(id: number): void {
    this.employees.update((list) => list.filter((e) => e.id !== id));
  }
}

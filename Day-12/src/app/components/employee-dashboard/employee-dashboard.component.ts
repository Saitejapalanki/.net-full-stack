import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-employee-dashboard',
  imports: [CommonModule],
  templateUrl: './employee-dashboard.component.html',
})
export class EmployeeDashboardComponent {
  auth = inject(AuthService);
  private employeeService = inject(EmployeeService);

  profile: Employee | undefined = this.employeeService.getEmployeeByEmail(
    this.auth.currentUser()?.email ?? ''
  );
  tasks: Task[] = this.employeeService.getTasks();
}

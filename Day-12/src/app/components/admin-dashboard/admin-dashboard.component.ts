import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { EmployeeService } from '../../services/employee.service';
import { EmployeeListComponent } from '../employee-list/employee-list.component';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, EmployeeListComponent],
  templateUrl: './admin-dashboard.component.html',
})
export class AdminDashboardComponent {
  auth = inject(AuthService);
  employeeService = inject(EmployeeService);
}

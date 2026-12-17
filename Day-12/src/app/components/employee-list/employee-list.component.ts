import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-list.component.html',
})
export class EmployeeListComponent {
  employeeService = inject(EmployeeService);

  showForm = false;
  editingId: number | null = null;
  form: Omit<Employee, 'id'> = this.emptyForm();

  private emptyForm(): Omit<Employee, 'id'> {
    return { name: '', email: '', department: '', designation: '', phone: '', joiningDate: '' };
  }

  openAdd(): void {
    this.editingId = null;
    this.form = this.emptyForm();
    this.showForm = true;
  }

  openEdit(employee: Employee): void {
    const { id, ...rest } = employee;
    this.editingId = id;
    this.form = { ...rest };
    this.showForm = true;
  }

  save(): void {
    if (this.editingId === null) {
      this.employeeService.add(this.form);
    } else {
      this.employeeService.update({ id: this.editingId, ...this.form });
    }
    this.cancel();
  }

  cancel(): void {
    this.showForm = false;
    this.editingId = null;
    this.form = this.emptyForm();
  }

  remove(employee: Employee): void {
    if (confirm(`Delete ${employee.name}?`)) {
      this.employeeService.delete(employee.id);
    }
  }
}

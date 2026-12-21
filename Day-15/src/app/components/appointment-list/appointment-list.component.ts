import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Appointment, DOCTORS } from '../../models/appointment';
import { AppointmentCardComponent } from '../appointment-card/appointment-card.component';

@Component({
  selector: 'app-appointment-list',
  imports: [CommonModule, FormsModule, AppointmentCardComponent],
  template: `
  <input type="search" class="form-control mb-2" placeholder="Search by patient name" [(ngModel)]="search">
  <select class="form-select mb-3" [(ngModel)]="department">
    <option value="">All departments</option>
    <option *ngFor="let d of departments" [value]="d">{{ d }}</option></select>
  <div class="alert alert-warning" *ngIf="!filtered.length">No Appointments Found</div>
  <app-appointment-card *ngFor="let a of filtered" [appointment]="a" (cancelled)="cancelled.emit($event)" />`
})
export class AppointmentListComponent {
  @Input() appointments: Appointment[] = [];
  @Output() cancelled = new EventEmitter<number>();
  departments = Object.keys(DOCTORS);
  search = '';
  department = '';

  get filtered() {
    const text = this.search.trim().toLowerCase();
    return this.appointments.filter(a => a.patientName.toLowerCase().includes(text) &&
      (!this.department || a.department === this.department));
  }
}

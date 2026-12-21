import { Component, ViewChild } from '@angular/core';
import { Appointment, AppointmentForm } from '../../models/appointment';
import { AppointmentFormComponent } from '../appointment-form/appointment-form.component';
import { AppointmentListComponent } from '../appointment-list/appointment-list.component';
import { AppointmentSummaryComponent } from '../appointment-summary/appointment-summary.component';

let saved: Appointment[] = []; // keeps data while moving between pages

@Component({
  selector: 'app-appointments',
  imports: [AppointmentFormComponent, AppointmentListComponent, AppointmentSummaryComponent],
  template: `
  <app-appointment-summary [appointments]="appointments" />
  <div class="mb-3">
    <button class="btn btn-outline-secondary me-2" (click)="clearForm()">Clear Appointment Form</button>
    <button class="btn btn-outline-primary" (click)="focusName()">Focus Patient Name</button>
  </div>
  <div class="row g-4">
    <div class="col-lg-6"><app-appointment-form (booked)="add($event)" /></div>
    <div class="col-lg-6"><app-appointment-list [appointments]="appointments" (cancelled)="cancel($event)" /></div>
  </div>`
})
export class AppointmentsComponent {
  @ViewChild(AppointmentFormComponent) formComponent!: AppointmentFormComponent;
  appointments = saved;

  add(data: AppointmentForm) {
    this.appointments = saved = [...this.appointments,
      { ...data, id: this.appointments.length + 1, status: 'Confirmed' }];
  }
  cancel(id: number) {
    this.appointments = saved = this.appointments.map(a =>
      a.id === id ? { ...a, status: 'Cancelled' } : a);
  }
  clearForm() { this.formComponent.resetAppointmentForm(); }
  focusName() { this.formComponent.focusPatientName(); }
}

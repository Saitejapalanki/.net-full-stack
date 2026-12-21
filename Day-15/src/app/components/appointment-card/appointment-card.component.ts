import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Appointment } from '../../models/appointment';

@Component({
  selector: 'app-appointment-card',
  imports: [CommonModule],
  template: `<div class="card card-body mb-3">
    <h5>#{{ appointment.id }} {{ appointment.patientName }}
      <span class="badge" [ngClass]="appointment.status === 'Confirmed' ? 'bg-success' : 'bg-danger'">{{ appointment.status }}</span></h5>
    <div>Age: {{ appointment.age }}, Gender: {{ appointment.gender }}</div>
    <div>Doctor: {{ appointment.doctor }} ({{ appointment.department }})</div>
    <div class="mb-2">Date: {{ appointment.date | date:'dd-MM-yyyy' }}, Time: {{ appointment.time }}</div>
    <button class="btn btn-outline-danger btn-sm align-self-start"
      [disabled]="appointment.status === 'Cancelled'" (click)="cancelled.emit(appointment.id)">Cancel</button>
  </div>`
})
export class AppointmentCardComponent {
  @Input({ required: true }) appointment!: Appointment;
  @Output() cancelled = new EventEmitter<number>();
}

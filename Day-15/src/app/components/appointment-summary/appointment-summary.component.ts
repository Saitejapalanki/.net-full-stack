import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Appointment } from '../../models/appointment';

@Component({
  selector: 'app-appointment-summary',
  imports: [CommonModule],
  template: `<div class="row g-3 mb-3">
    <div class="col-md-4" *ngFor="let item of items">
      <div class="card card-body text-center" [ngClass]="item.style">
        <h6>{{ item.label }}</h6><h2>{{ item.count }}</h2></div></div></div>`
})
export class AppointmentSummaryComponent implements OnChanges {
  @Input() appointments: Appointment[] = [];

  items: { label: string; count: number; style: string }[] = [];

  ngOnChanges() {
    const count = (s: string) => this.appointments.filter(a => a.status === s).length;
    this.items = [
      { label: 'Total Appointments', count: this.appointments.length, style: 'text-bg-primary' },
      { label: 'Confirmed Appointments', count: count('Confirmed'), style: 'text-bg-success' },
      { label: 'Cancelled Appointments', count: count('Cancelled'), style: 'text-bg-danger' }
    ];
  }
}

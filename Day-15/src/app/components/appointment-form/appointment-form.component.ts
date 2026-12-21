import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { AppointmentForm, DOCTORS } from '../../models/appointment';
import { NoPastDateDirective } from '../../directives/no-past-date.directive';

const empty = (): AppointmentForm => ({ patientName: '', email: '', phone: '', age: null,
  gender: '', department: '', doctor: '', date: '', time: '', reason: '', terms: false });

@Component({
  selector: 'app-appointment-form',
  imports: [CommonModule, FormsModule, NoPastDateDirective],
  templateUrl: './appointment-form.component.html'
})
export class AppointmentFormComponent {
  @Output() booked = new EventEmitter<AppointmentForm>();
  @ViewChild('form') form!: NgForm;
  @ViewChild('nameInput') nameInput!: ElementRef<HTMLInputElement>;
  model = empty();
  departments = Object.keys(DOCTORS);
  today = new Date().toLocaleDateString('en-CA');
  success = '';

  get doctors() { return DOCTORS[this.model.department] ?? []; }

  submit() {
    if (this.form.invalid) return;
    this.booked.emit({ ...this.model });
    const message = `Appointment booked for ${this.model.patientName}.`;
    this.resetAppointmentForm();
    this.success = message;
  }
  resetAppointmentForm() {
    this.model = empty();
    this.form.resetForm(empty());
    this.success = '';
  }
  focusPatientName() { this.nameInput.nativeElement.focus(); }
}

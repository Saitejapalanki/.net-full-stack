import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { HOSPITAL_NAME } from '../../models/appointment';

@Component({
  selector: 'app-home',
  template: `<div class="row align-items-center g-4">
    <div class="col-md-6"><h1>Welcome to {{ name }}</h1>
      <p class="lead">{{ info }}</p>
      <button class="btn btn-primary btn-lg" (click)="book()">Book Appointment</button></div>
    <div class="col-md-6"><img class="img-fluid rounded" [src]="image" [alt]="name"></div></div>`
})
export class HomeComponent {
  private router = inject(Router);
  name = HOSPITAL_NAME;
  info = 'Care from experienced doctors in five departments, with emergency support all day.';
  image = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360"><rect width="600" height="360" fill="#cfe2ff"/><rect x="150" y="100" width="300" height="260" fill="#fff"/><path d="M280 130h40v35h35v40h-35v35h-40v-35h-35v-40h35z" fill="#dc3545"/><rect x="270" y="280" width="60" height="80" fill="#0d6efd"/></svg>');
  book() { this.router.navigate(['/appointments']); }
}

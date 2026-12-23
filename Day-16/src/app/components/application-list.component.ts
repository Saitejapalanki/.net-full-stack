import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ExperiencePipe } from '../pipes/experience.pipe';
import { ApplicationService } from '../services/application.service';

@Component({ selector: 'app-application-list', imports: [ReactiveFormsModule, RouterLink, CurrencyPipe, ExperiencePipe], template: `
<h2>Applications</h2>
<div class="row g-2 mb-3">
  <div class="col-md-8"><input class="form-control" placeholder="Search by applicant name" aria-label="Search by name" [formControl]="search"></div>
  <div class="col-md-4"><select class="form-select" aria-label="Filter by job role" [formControl]="role">
    <option value="">All job roles</option>@for (r of roles; track r) { <option [value]="r">{{ r }}</option> }</select></div>
</div>
@if (filtered.length) {
  <div class="table-responsive"><table class="table table-striped bg-white align-middle">
    <thead><tr><th>Name</th><th>Email</th><th>Qualification</th><th>Job role</th><th>Experience</th><th>Skills</th><th>Expected salary</th><th>Actions</th></tr></thead>
    <tbody>@for (a of filtered; track a.id) {
      <tr><td>{{ a.personalInformation.fullName }}</td><td>{{ a.personalInformation.email }}</td>
        <td>{{ a.educationalInformation.qualification }}</td><td>{{ a.professionalInformation.jobRole }}</td>
        <td>{{ a.professionalInformation | experience }}</td>
        <td>@for (s of a.skills; track $index) { <span class="badge text-bg-primary me-1">{{ s.name }}</span> }</td>
        <td>{{ a.professionalInformation.expectedSalary | currency:'INR' }}</td>
        <td class="text-nowrap"><a class="btn btn-sm btn-outline-primary me-1" [routerLink]="['/applications', a.id]">View Details</a>
          <button class="btn btn-sm btn-outline-danger" (click)="remove(a.id)">Delete</button></td></tr> }</tbody>
  </table></div>
} @else { <div class="alert alert-info">No Applications Found. <a routerLink="/apply" class="alert-link">Apply now</a></div> }` })
export class ApplicationListComponent {
  private service = inject(ApplicationService);
  search = new FormControl('', { nonNullable: true });
  role = new FormControl('', { nonNullable: true });
  applications = this.service.getAllApplications();

  get roles() { return [...new Set(this.applications.map(a => a.professionalInformation.jobRole))]; }
  get filtered() {
    const term = this.search.value.trim().toLowerCase();
    return this.applications.filter(a => a.personalInformation.fullName.toLowerCase().includes(term)
      && (!this.role.value || a.professionalInformation.jobRole === this.role.value));
  }
  remove(id: number) {
    if (!confirm('Delete this application?')) return;
    this.service.deleteApplication(id);
    this.applications = this.service.getAllApplications();
  }
}

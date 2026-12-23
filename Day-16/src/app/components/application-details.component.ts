import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ExperiencePipe } from '../pipes/experience.pipe';
import { ApplicationService } from '../services/application.service';

@Component({ selector: 'app-application-details', imports: [RouterLink, CurrencyPipe, DatePipe, ExperiencePipe], template: `
@if (app) {
  <div class="card mb-3"><div class="card-body">
    <h2>{{ app.personalInformation.fullName }}</h2>
    @let p = app.personalInformation; @let e = app.educationalInformation; @let w = app.professionalInformation;
    <div class="row g-3">
      <div class="col-md-4"><h5>Personal</h5>{{ p.email }}<br>{{ p.phone }}<br>Born {{ p.dob | date:'longDate' }}<br>{{ p.gender }}<br>{{ p.address }}, {{ p.city }} {{ p.pinCode }}<br>Username: {{ app.accountInformation.username }}</div>
      <div class="col-md-4"><h5>Education</h5>{{ e.qualification }}, {{ e.specialization }}<br>{{ e.college }}<br>Graduated {{ e.graduationYear }}<br>{{ e.percentage }}%</div>
      <div class="col-md-4"><h5>Professional</h5>{{ w.jobRole }}<br>{{ w | experience }}<br>Expected: {{ w.expectedSalary | currency:'INR' }}<br>Location: {{ w.preferredLocation }}
        @if (w.experienceType === 'Experienced') { <br>Previous: {{ w.previousCompany }}<br>Notice: {{ w.noticePeriod }} }</div>
    </div>
  </div></div>
  <h4>Skills</h4>
  <p>@for (s of app.skills; track $index) { <span class="badge text-bg-primary me-2">{{ s.name }}: {{ s.level }}</span> }</p>
  <h4>Projects</h4>
  @for (j of app.projects; track $index) {
    <div class="card mb-2"><div class="card-body"><h5>{{ j.title }}</h5><p class="mb-1">{{ j.technologies }}</p><p>{{ j.description }}</p>
      @if (j.githubUrl) { <a [href]="j.githubUrl" target="_blank" rel="noopener">{{ j.githubUrl }}</a> }</div></div>
  } @empty { <p>No projects added.</p> }
} @else { <div class="alert alert-warning">Application not found.</div> }
<a class="btn btn-secondary mt-3" routerLink="/applications">Back to Applications</a>` })
export class ApplicationDetailsComponent {
  app = inject(ApplicationService).getApplicationById(Number(inject(ActivatedRoute).snapshot.paramMap.get('id')));
}

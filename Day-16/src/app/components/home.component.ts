import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({ selector: 'app-home', imports: [RouterLink], template: `
<div class="card"><div class="card-body p-4 p-md-5">
  <h1>Welcome to the Job Application Portal</h1>
  <p class="lead">Apply for development, testing, data and design roles in one form.</p>
  <p>Add your education, experience, skills and projects, then review submitted applications.</p>
  <a class="btn btn-primary btn-lg" routerLink="/apply">Apply Now</a>
</div></div>` })
export class HomeComponent {}

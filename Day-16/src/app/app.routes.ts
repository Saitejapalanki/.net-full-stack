import { Routes } from '@angular/router';
import { HomeComponent } from './components/home.component';
import { JobFormComponent } from './components/job-form.component';
import { ApplicationListComponent } from './components/application-list.component';
import { ApplicationDetailsComponent } from './components/application-details.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'apply', component: JobFormComponent },
  { path: 'applications', component: ApplicationListComponent },
  { path: 'applications/:id', component: ApplicationDetailsComponent },
  { path: '**', redirectTo: 'home' }
];

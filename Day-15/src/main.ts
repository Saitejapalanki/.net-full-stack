import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterOutlet, Routes } from '@angular/router';
import { HeaderComponent } from './app/components/header/header.component';
import { FooterComponent } from './app/components/footer/footer.component';
import { HomeComponent } from './app/components/home/home.component';
import { AppointmentsComponent } from './app/components/appointments/appointments.component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'appointments', component: AppointmentsComponent },
  { path: '**', redirectTo: 'home' }
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  template: '<app-header /><main class="container my-4"><router-outlet /></main><app-footer />'
})
class AppComponent {}

bootstrapApplication(AppComponent, { providers: [provideRouter(routes)] })
  .catch(err => console.error(err));

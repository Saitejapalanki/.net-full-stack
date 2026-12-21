import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, RouterOutlet, Routes } from '@angular/router';
import { HeaderComponent } from './app/components/header/header.component';
import { FooterComponent } from './app/components/footer/footer.component';
import { HomeComponent } from './app/components/home/home.component';
import { ShowsComponent } from './app/components/shows/shows.component';
import { ShowDetailsComponent } from './app/components/show-details/show-details.component';
import { EpisodesComponent } from './app/components/episodes/episodes.component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'shows', component: ShowsComponent },
  { path: 'shows/:id', component: ShowDetailsComponent },
  { path: 'shows/:id/episodes', component: EpisodesComponent },
  { path: '**', redirectTo: 'home' }
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  template: '<app-header /><main class="container my-4"><router-outlet /></main><app-footer />'
})
class AppComponent {}

bootstrapApplication(AppComponent, { providers: [provideHttpClient(), provideRouter(routes)] })
  .catch(err => console.error(err));

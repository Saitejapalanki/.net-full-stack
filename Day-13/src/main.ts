import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { HeaderComponent } from './app/components/header/header.component';
import { MoviesComponent } from './app/components/movies/movies.component';
import { FooterComponent } from './app/components/footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, MoviesComponent, FooterComponent],
  template: '<app-header /><app-movies /><app-footer />'
})
class AppComponent {}

bootstrapApplication(AppComponent).catch(err => console.error(err));

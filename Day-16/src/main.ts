import { Component, provideZoneChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterOutlet } from '@angular/router';
import { routes } from './app/app.routes';
import { HeaderComponent } from './app/components/header.component';

@Component({ selector: 'app-root', imports: [HeaderComponent, RouterOutlet],
  template: '<app-header/><main class="container py-4"><router-outlet/></main>' })
class AppComponent {}

bootstrapApplication(AppComponent, { providers: [provideZoneChangeDetection(), provideRouter(routes)] })
  .catch(err => console.error(err));

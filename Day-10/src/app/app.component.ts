import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { HomeComponent } from './home/home.component';
import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, HomeComponent, FooterComponent],
  template: `
    <app-header></app-header>
    <main>
      <app-home></app-home>
    </main>
    <app-footer></app-footer>
  `
})
export class AppComponent {}
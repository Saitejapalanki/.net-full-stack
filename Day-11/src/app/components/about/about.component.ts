import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section class="panel">
      <h1>About Our Institution</h1>
      <p>Our institution supports quality technical education, practical learning, innovation, and career development.</p>
      <p>This sample application demonstrates Angular components, reusable UI, static routes, dynamic routes, and query parameter filtering.</p>
    </section>
  `,
  styles: [`
    .panel { background:white; padding:36px; border-radius:16px; box-shadow:0 8px 30px #20344b12; line-height:1.8; }
    h1 { color:#243b55; }
  `]
})
export class AboutComponent {}

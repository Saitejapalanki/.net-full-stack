import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero">
      <p class="eyebrow">WELCOME</p>
      <h1>Student Management System</h1>
      <p>Manage student information, explore departments, and view student profiles in one simple application.</p>
      <a routerLink="/students" class="button">Explore Students</a>
    </section>
  `,
  styles: [`
    .hero { text-align:center; padding:90px 20px; background:white; border-radius:18px; box-shadow:0 8px 30px #20344b12; }
    .eyebrow { color:#3975b9; font-weight:700; letter-spacing:3px; }
    h1 { color:#243b55; font-size:clamp(30px,5vw,46px); margin:12px 0; }
    .hero p:not(.eyebrow) { max-width:650px; margin:0 auto 28px; line-height:1.7; color:#607080; }
    .button { display:inline-block; background:#243b55; color:white; text-decoration:none; padding:12px 22px; border-radius:8px; }
  `]
})
export class HomeComponent {}

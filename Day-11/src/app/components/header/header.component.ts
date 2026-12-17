import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="topbar">
      <a class="brand" routerLink="/home">Student Management</a>
      <nav>
        <a routerLink="/home" routerLinkActive="active">Home</a>
        <a routerLink="/about" routerLinkActive="active">About</a>
        <a routerLink="/students" routerLinkActive="active">Students</a>
      </nav>
    </header>
  `,
  styles: [`
    .topbar { background:#243b55; color:white; padding:18px max(22px, calc((100% - 1100px)/2)); display:flex; justify-content:space-between; align-items:center; gap:20px; flex-wrap:wrap; }
    .brand { color:white; text-decoration:none; font-size:21px; font-weight:700; }
    nav { display:flex; gap:20px; }
    nav a { color:#e9eef5; text-decoration:none; }
    nav a.active, nav a:hover { color:#ffd166; }
  `]
})
export class HeaderComponent {}

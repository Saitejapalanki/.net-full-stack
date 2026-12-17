import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="site-header">
      <div class="brand">Student App</div>
      <nav aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#about">About Angular</a>
      </nav>
    </header>
  `,
  styles: [`
    .site-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
      padding: 22px max(6%, calc((100% - 1100px) / 2));
      background: #183b66;
      color: white;
    }
    .brand { font-size: 1.4rem; font-weight: 700; }
    nav { display: flex; gap: 24px; }
    nav a { color: white; text-decoration: none; font-weight: 600; }
    nav a:hover { text-decoration: underline; }
    @media (max-width: 480px) {
      .site-header { flex-direction: column; }
    }
  `]
})
export class HeaderComponent {}
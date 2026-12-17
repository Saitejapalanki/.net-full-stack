import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="site-footer">
      <p>© 2026 Student App. All rights reserved.</p>
    </footer>
  `,
  styles: [`
    .site-footer {
      padding: 20px;
      text-align: center;
      background: #183b66;
      color: white;
    }
    p { margin: 0; }
  `]
})
export class FooterComponent {}
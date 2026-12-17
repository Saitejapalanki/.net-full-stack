import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `<footer><p>© 2026 Student Management System</p><small>Built with Angular routing and reusable components</small></footer>`,
  styles: [`
    footer { background:#243b55; color:white; text-align:center; padding:20px; }
    footer p { margin:0 0 6px; }
    footer small { color:#d8e1ec; }
  `]
})
export class FooterComponent {}

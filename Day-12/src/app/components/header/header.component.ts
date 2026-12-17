import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  auth = inject(AuthService);
  private router = inject(Router);

  menuOpen = signal(false); // mobile menu toggle (no Bootstrap JS needed)

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  logout(): void {
    this.auth.logout(); // clears localStorage
    this.menuOpen.set(false);
    this.router.navigate(['/login']);
  }
}

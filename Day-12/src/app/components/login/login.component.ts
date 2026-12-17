import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
})
export class LoginComponent implements OnInit {
  private auth = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  errorMessage = '';

  ngOnInit(): void {
    // Already logged in? Skip the login page.
    const user = this.auth.currentUser();
    if (user) {
      this.router.navigate([this.auth.homeRouteFor(user.role)]);
    }
  }

  onLogin(): void {
    const user = this.auth.login(this.email, this.password);
    if (!user) {
      this.errorMessage = 'Invalid email or password. Please try again.';
      return;
    }
    this.errorMessage = '';
    // Role-based redirect: ADMIN -> admin dashboard, EMPLOYEE -> employee dashboard
    this.router.navigate([this.auth.homeRouteFor(user.role)]);
  }
}

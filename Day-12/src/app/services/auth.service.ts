import { Injectable, computed, signal } from '@angular/core';
import { Role, User } from '../models/user.model';

interface StaticCredential extends User {
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly USER_KEY = 'loggedInUser';
  private readonly ROLE_KEY = 'role';

  /** Static credentials (practice only - no backend). */
  private readonly credentials: StaticCredential[] = [
    { name: 'Admin User', email: 'admin@gmail.com', password: 'Admin@123', role: 'ADMIN' },
    { name: 'Priya Sharma', email: 'employee@gmail.com', password: 'Employee@123', role: 'EMPLOYEE' },
  ];

  /** Reactive state so the header updates instantly on login/logout. */
  readonly currentUser = signal<User | null>(this.loadUser());
  readonly isLoggedIn = computed(() => this.currentUser() !== null);

  /** Returns the user on success, or null for invalid credentials. */
  login(email: string, password: string): User | null {
    const match = this.credentials.find(
      (c) => c.email === email.trim().toLowerCase() && c.password === password
    );
    if (!match) {
      return null;
    }
    const user: User = { name: match.name, email: match.email, role: match.role };
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    localStorage.setItem(this.ROLE_KEY, user.role);
    this.currentUser.set(user);
    return user;
  }

  logout(): void {
    localStorage.removeItem(this.USER_KEY);
    localStorage.removeItem(this.ROLE_KEY);
    this.currentUser.set(null);
  }

  hasRole(role: Role): boolean {
    return this.currentUser()?.role === role;
  }

  /** Where each role lands after login. */
  homeRouteFor(role: Role): string {
    return role === 'ADMIN' ? '/admin/dashboard' : '/employee/dashboard';
  }

  private loadUser(): User | null {
    try {
      const raw = localStorage.getItem(this.USER_KEY);
      if (!raw) {
        return null;
      }
      const user = JSON.parse(raw) as User;
      return user.role === 'ADMIN' || user.role === 'EMPLOYEE' ? user : null;
    } catch {
      return null; // corrupted storage -> treat as logged out
    }
  }
}

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Role } from '../models/user.model';

/**
 * Allows access only if the logged-in user has the role given in the route's
 * `data: { role: 'ADMIN' }`. Wrong role -> /unauthorized, not logged in -> /login.
 */
export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const requiredRole = route.data['role'] as Role;

  if (!auth.isLoggedIn()) {
    return router.createUrlTree(['/login']);
  }
  return auth.hasRole(requiredRole) ? true : router.createUrlTree(['/unauthorized']);
};

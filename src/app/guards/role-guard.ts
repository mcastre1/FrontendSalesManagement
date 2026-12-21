import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';

import { AuthService } from '../services/auth';
import { AuthUser } from '../models/auth-user';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const allowedRoles = route.data['roles'] as string[];

  const checkRoles = (user: AuthUser) => {
    const hasPermission = allowedRoles.some(role =>
      user.roles.includes(role)
    );

    return hasPermission
      ? true
      : router.createUrlTree(['/dashboard']);
  };

  const user = authService.currentUser();

  if (user) {
    return checkRoles(user);
  }

  return authService.restoreSession().pipe(
    map(user => checkRoles(user)),
    catchError(() => of(router.createUrlTree(['/login'])))
  );
};
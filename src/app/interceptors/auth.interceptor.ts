import { inject } from '@angular/core';
import {
  HttpInterceptorFn
} from '@angular/common/http';

import { AuthService } from '../services/auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(AuthService);

  const apiOrigin =
    'https://controllerbasedsalesapi-production.up.railway.app';

  if (!req.url.startsWith(`${apiOrigin}/`)) {
    return next(req);
  }

  const isWriteRequest =
    !['GET', 'HEAD', 'OPTIONS'].includes(req.method);

  const token = authService.csrfToken();

  const headers =
    isWriteRequest && token
      ? req.headers.set('X-XSRF-TOKEN', token)
      : req.headers;

  const modifiedRequest = req.clone({
    withCredentials: true,
    headers
  });

  return next(modifiedRequest);
};
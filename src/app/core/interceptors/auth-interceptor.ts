import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth-service';
import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).getToken;

  const isOurApi = req.url.startsWith(environment.apiUrl);
  const isTokenEndpoint = req.url.startsWith(`${environment.apiUrl}Token/`);

  if (!token || !isOurApi || isTokenEndpoint) {
    return next(req);
  }

  return next(
    req.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    })
  );
};
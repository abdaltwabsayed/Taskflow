import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { tap } from 'rxjs';
import { AuthService } from './auth.service';

/** Adds the login token to every API call, and logs out when the token has expired. */
export const authInterceptor: HttpInterceptorFn = (request, next) => {
  if (request.url.startsWith('/api/auth/')) return next(request);

  const auth = inject(AuthService);
  const withToken = request.clone({ setHeaders: { Authorization: `Bearer ${auth.token()}` } });

  return next(withToken).pipe(
    tap({
      error: (error: HttpErrorResponse) => {
        if (error.status === 401) auth.logout();
      },
    }),
  );
};

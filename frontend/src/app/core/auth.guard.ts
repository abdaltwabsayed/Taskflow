import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

/** Sends visitors who are not logged in to the login page. */
export const authGuard: CanActivateFn = () =>
  inject(AuthService).user() ? true : inject(Router).parseUrl('/login');

/** Sends logged-in users away from the login page. */
export const guestGuard: CanActivateFn = () =>
  inject(AuthService).user() ? inject(Router).parseUrl('/') : true;

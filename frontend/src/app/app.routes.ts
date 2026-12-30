import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { AuthService } from './core/auth.service';
import { authGuard, guestGuard } from './core/auth.guard';

// loadComponent downloads a page only when it is first opened.
const login = () => import('./features/auth/login').then((m) => m.Login);

export const routes: Routes = [
  {
    // "/" is the public home page for visitors. After login this route no longer
    // matches, so "/" falls through to the dashboard below.
    path: '',
    pathMatch: 'full',
    canMatch: [() => !inject(AuthService).user()],
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  { path: 'login', canActivate: [guestGuard], loadComponent: login },
  { path: 'register', canActivate: [guestGuard], loadComponent: login, data: { register: true } },
  {
    // These pages share the shell: the sidebar and the dialogs.
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/shell').then((m) => m.Shell),
    children: [
      { path: '', loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard) },
      { path: 'projects', loadComponent: () => import('./features/projects/projects').then((m) => m.Projects) },
      { path: 'upcoming', loadComponent: () => import('./features/upcoming/upcoming').then((m) => m.Upcoming) },
      { path: 'focus', loadComponent: () => import('./features/focus/focus').then((m) => m.Focus) },
      { path: 'settings', loadComponent: () => import('./features/settings/settings').then((m) => m.Settings) },
      { path: 'about', loadComponent: () => import('./pages/about/about').then((m) => m.About) },
    ],
  },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound) },
];

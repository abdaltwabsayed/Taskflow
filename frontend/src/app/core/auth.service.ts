import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { User } from './models';

interface AuthResponse {
  token: string;
  user: User;
}

const STORAGE_KEY = 'taskflow.session';

/** Knows who is logged in. The session is saved, so a page refresh keeps you logged in. */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  private session = signal<AuthResponse | null>(
    JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null'),
  );

  user = () => this.session()?.user ?? null;
  token = () => this.session()?.token ?? null;

  login(email: string, password: string) {
    return this.http
      .post<AuthResponse>('/api/auth/login', { email, password })
      .pipe(tap((session) => this.start(session)));
  }

  register(name: string, email: string, password: string) {
    return this.http
      .post<AuthResponse>('/api/auth/register', { name, email, password })
      .pipe(tap((session) => this.start(session)));
  }

  logout() {
    localStorage.removeItem(STORAGE_KEY);
    this.session.set(null);
    this.router.navigateByUrl('/login');
  }

  private start(session: AuthResponse) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    this.session.set(session);
  }
}

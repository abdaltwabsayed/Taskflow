import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([{ path: 'login', children: [] }])] });
  });

  it('remembers the user after login and forgets them after logout', () => {
    const service = TestBed.inject(AuthService);
    expect(service.user()).toBeNull();

    service.login('sara@example.com', 'password123').subscribe();
    TestBed.inject(HttpTestingController)
      .expectOne('/api/auth/login')
      .flush({ token: 'abc', user: { id: '1', name: 'Sara', email: 'sara@example.com' } });
    expect(service.user()?.name).toBe('Sara');
    expect(service.token()).toBe('abc');
    expect(localStorage.getItem('taskflow.session')).not.toContain('password123');

    service.logout();
    expect(service.user()).toBeNull();
    expect(localStorage.getItem('taskflow.session')).toBeNull();
  });
});

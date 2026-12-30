import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Login } from './login';

describe('Login', () => {
  let fixture: ComponentFixture<Login>;

  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    fixture = TestBed.createComponent(Login);
    await fixture.whenStable();
  });

  it('shows errors instead of sending an empty form', async () => {
    fixture.nativeElement.querySelector('button[type=submit]').click();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('.text-error').length).toBe(2);
    TestBed.inject(HttpTestingController).expectNone('/api/auth/login');
  });

  it('has links back to the home page and to the register page', () => {
    const navbar = fixture.nativeElement.querySelector('app-public-navbar');
    expect(navbar.querySelector('a[href="/"]')).toBeTruthy();
    expect(navbar.querySelector('a[href="/register"]')).toBeTruthy();
  });

  it('asks for a name only when registering', async () => {
    const nameInput = () => fixture.nativeElement.querySelector('[formControlName=name]');
    expect(nameInput()).toBeNull();
    fixture.componentRef.setInput('register', true);
    await fixture.whenStable();
    expect(nameInput()).toBeTruthy();
  });
});

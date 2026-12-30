import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';

describe('the "/" page', () => {
  async function open() {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    });
    const harness = await RouterTestingHarness.create('/');
    return harness.fixture.nativeElement as HTMLElement;
  }

  afterEach(() => localStorage.clear());

  it('is the public home page for visitors', async () => {
    localStorage.clear();
    const page = await open();
    expect(page.querySelector('app-home')).toBeTruthy();
    expect(page.querySelector('a[href="/register"]')).toBeTruthy();
  });

  it('is the app for logged-in users', async () => {
    const user = { id: '1', name: 'Sara', email: 'sara@example.com' };
    localStorage.setItem('taskflow.session', JSON.stringify({ token: 'abc', user }));
    const page = await open();
    expect(page.querySelector('app-home')).toBeNull();
    expect(page.querySelector('app-sidebar')).toBeTruthy();
  });
});

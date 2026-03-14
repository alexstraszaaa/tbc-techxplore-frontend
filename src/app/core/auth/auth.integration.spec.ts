import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  HTTP_INTERCEPTORS,
  HttpClient,
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router, RouterOutlet, Routes } from '@angular/router';

import { AuthService } from './services/auth.service';
import { authGuard } from './guards/auth.guard';
import { AuthInterceptor } from './interceptors/auth.interceptor';

@Component({
  standalone: true,
  imports: [RouterOutlet],
  template: '<router-outlet />',
})
class TestShellComponent {}

@Component({
  standalone: true,
  template: '<p>Login</p>',
})
class DummyLoginComponent {}

@Component({
  standalone: true,
  template: '<p>Protected</p>',
})
class DummyProtectedComponent {}

describe('Auth Integration', () => {
  let router: Router;
  let http: HttpClient;
  let httpMock: HttpTestingController;
  let authService: AuthService;

  const routes: Routes = [
    {
      path: '',
      component: TestShellComponent,
      children: [
        { path: 'login', component: DummyLoginComponent },
        { path: 'protected', component: DummyProtectedComponent, canActivate: [authGuard] },
      ],
    },
  ];

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [TestShellComponent, DummyLoginComponent, DummyProtectedComponent],
      providers: [
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
        provideRouter(routes),
        { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
    authService = TestBed.inject(AuthService);

    const fixture = TestBed.createComponent(TestShellComponent);
    fixture.detectChanges();
    await router.navigateByUrl('/login');
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('should redirect unauthenticated user from protected route to login', async () => {
    await router.navigateByUrl('/protected');

    expect(router.url).toBe('/login');
  });

  it('should allow access to protected route with non-expired token', async () => {
    const futurePayload = btoa(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 3600 }));
    localStorage.setItem('auth_token', `a.${futurePayload}.c`);

    await router.navigateByUrl('/protected');

    expect(router.url).toBe('/protected');
  });

  it('should login and then attach auth header on protected request', () => {
    authService.login({ email: 'owner@mail.com', password: 'Owner123!' }).subscribe();

    const loginReq = httpMock.expectOne((r) => r.url.includes('/api/Auth/login'));
    expect(loginReq.request.headers.has('Authorization')).toBe(false);
    loginReq.flush({ token: 'integration-token', user: { id: 1 } });

    http.get('/api/protected').subscribe();

    const protectedReq = httpMock.expectOne('/api/protected');
    expect(protectedReq.request.headers.get('Authorization')).toBe('Bearer integration-token');
    protectedReq.flush({ ok: true });
  });

  it('should trigger logout on 401 from protected request', () => {
    authService.setToken('integration-token');
    const logoutSpy = vi.spyOn(authService, 'logout');

    http.get('/api/protected').subscribe({
      error: () => {
        // expected
      },
    });

    const protectedReq = httpMock.expectOne('/api/protected');
    protectedReq.flush({}, { status: 401, statusText: 'Unauthorized' });

    expect(logoutSpy).toHaveBeenCalledTimes(1);
  });
});

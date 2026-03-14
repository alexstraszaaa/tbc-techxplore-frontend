import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router } from '@angular/router';

import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  const routerMock = {
    navigate: vi.fn(),
  };

  beforeEach(() => {
    routerMock.navigate.mockReset();
    localStorage.clear();

    TestBed.configureTestingModule({
      providers: [
        AuthService,
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: Router, useValue: routerMock },
      ],
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should create', () => {
    expect(service).toBeTruthy();
  });

  it('should login and store token', () => {
    let responseBody: any;

    service.login({ email: 'owner@mail.com', password: 'Owner123!' }).subscribe((response) => {
      responseBody = response;
    });

    expect(service.isLoading()).toBe(true);

    const req = httpMock.expectOne((r) => r.url.includes('/api/Auth/login'));
    expect(req.request.method).toBe('POST');
    req.flush({ token: 'token-value', user: { id: 1 } });

    expect(responseBody.token).toBe('token-value');
    expect(service.getToken()).toBe('token-value');
    expect(service.isAuthenticated$.value).toBe(true);
    expect(service.currentUser$.value).toEqual({ id: 1 });
    expect(service.isLoading()).toBe(false);
  });

  it('should accept alternate token shape in login response', () => {
    service.login({ email: 'owner@mail.com', password: 'Owner123!' }).subscribe();

    const req = httpMock.expectOne((r) => r.url.includes('/api/Auth/login'));
    req.flush({ data: { token: 'nested-token' }, user: { id: 7 } });

    expect(service.getToken()).toBe('nested-token');
    expect(service.isAuthenticated$.value).toBe(true);
  });

  it('should fail login when token is missing', () => {
    let caughtError: unknown;

    service.login({ email: 'owner@mail.com', password: 'Owner123!' }).subscribe({
      error: (err) => {
        caughtError = err;
      },
    });

    const req = httpMock.expectOne((r) => r.url.includes('/api/Auth/login'));
    req.flush({ user: { id: 1 } });

    expect(caughtError).toBeTruthy();
    expect(service.isAuthenticated$.value).toBe(false);
    expect(service.getToken()).toBeNull();
    expect(service.isLoading()).toBe(false);
  });

  it('should logout and clear auth state', () => {
    service.setToken('abc');
    service.isAuthenticated$.next(true);
    service.currentUser$.next({ id: 11 });

    service.logout();

    expect(service.getToken()).toBeNull();
    expect(service.isAuthenticated$.value).toBe(false);
    expect(service.currentUser$.value).toBeNull();
    expect(routerMock.navigate).toHaveBeenCalledWith(['/login']);
  });

  it('should evaluate token expiration correctly', () => {
    expect(service.isTokenExpired()).toBe(true);

    const futurePayload = btoa(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 3600 }));
    localStorage.setItem('auth_token', `a.${futurePayload}.c`);
    expect(service.isTokenExpired()).toBe(false);

    const pastPayload = btoa(JSON.stringify({ exp: Math.floor(Date.now() / 1000) - 10 }));
    localStorage.setItem('auth_token', `a.${pastPayload}.c`);
    expect(service.isTokenExpired()).toBe(true);

    localStorage.setItem('auth_token', 'not-a-jwt');
    expect(service.isTokenExpired()).toBe(true);
  });
});

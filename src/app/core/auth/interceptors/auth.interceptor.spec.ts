import { TestBed } from '@angular/core/testing';
import {
  HTTP_INTERCEPTORS,
  HttpClient,
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router } from '@angular/router';

import { AuthInterceptor } from './auth.interceptor';
import { AuthService } from '../services/auth.service';

describe('AuthInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;

  const authServiceMock = {
    getToken: vi.fn(),
    logout: vi.fn(),
  };

  const routerMock = {
    navigate: vi.fn(),
  };

  beforeEach(() => {
    authServiceMock.getToken.mockReset();
    authServiceMock.logout.mockReset();

    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
        { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
        { provide: AuthService, useValue: authServiceMock },
        { provide: Router, useValue: routerMock },
      ],
    });

    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should add Authorization header for non-login requests when token exists', () => {
    authServiceMock.getToken.mockReturnValue('abc-token');

    http.get('/api/protected').subscribe();

    const req = httpMock.expectOne('/api/protected');
    expect(req.request.headers.get('Authorization')).toBe('Bearer abc-token');
    req.flush({});
  });

  it('should not add Authorization header for login requests', () => {
    authServiceMock.getToken.mockReturnValue('abc-token');

    http.post('/api/Auth/login', {}).subscribe();

    const req = httpMock.expectOne('/api/Auth/login');
    expect(req.request.headers.has('Authorization')).toBe(false);
    req.flush({ token: 'ok' });
  });

  it('should call logout on 401 response', () => {
    authServiceMock.getToken.mockReturnValue('abc-token');

    http.get('/api/protected').subscribe({
      error: () => {
        // expected
      },
    });

    const req = httpMock.expectOne('/api/protected');
    req.flush({ message: 'Unauthorized' }, { status: 401, statusText: 'Unauthorized' });

    expect(authServiceMock.logout).toHaveBeenCalledTimes(1);
  });
});

import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap, finalize } from 'rxjs/operators';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user?: any;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = environment.apiUrl;
  private tokenKey = 'auth_token';

  isAuthenticated$ = new BehaviorSubject<boolean>(this.hasToken());
  currentUser$ = new BehaviorSubject<any>(null);
  isLoading = signal(false);

  constructor(private http: HttpClient, private router: Router) {}

  login(credentials: LoginRequest): Observable<LoginResponse> {
    this.isLoading.set(true);
    return this.http.post<LoginResponse>(
      `${this.apiUrl}/api/Auth/login`,
      credentials
    ).pipe(
      tap((response) => {
        const token = this.extractToken(response);

        if (!token) {
          throw new Error('Login response did not include a token.');
        }

        this.setToken(token);
        this.isAuthenticated$.next(true);
        this.currentUser$.next(response.user);
      }),
      finalize(() => this.isLoading.set(false))
    );
  }

  logout(): void {
    this.removeToken();
    this.isAuthenticated$.next(false);
    this.currentUser$.next(null);
    this.router.navigate(['/login']);
  }

  setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  hasToken(): boolean {
    return !!this.getToken();
  }

  removeToken(): void {
    localStorage.removeItem(this.tokenKey);
  }

  isTokenExpired(): boolean {
    const token = this.getToken();
    if (!token) return true;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expiry = payload.exp * 1000;
      return Date.now() >= expiry;
    } catch {
      return true;
    }
  }

  private extractToken(response: LoginResponse | any): string | null {
    return response?.token
      ?? response?.data?.token
      ?? response?.accessToken
      ?? response?.result?.token
      ?? null;
  }
}

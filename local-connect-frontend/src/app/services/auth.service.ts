import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { environment } from '../../environments/environment';

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  phoneNumber?: string;
  role?: 'user' | 'admin' | 'worker';
}

interface LoginResponse {
  message: string;
  token: string;
  user: AuthUser;
}

const STORAGE_KEY = 'lc_auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly base = environment.apiUrl;

  private current$ = new BehaviorSubject<AuthUser | null>(this.restoreUser());
  user$ = this.current$.asObservable();

  constructor(private http: HttpClient) {}

  login(credentials: { email?: string; phoneNumber?: string; password: string }): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.base}/auth/login`, credentials).pipe(
      tap(res => this.persist(res))
    );
  }

  signup(payload: { fullName: string; email: string; phoneNumber: string; password: string }): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.base}/auth/signup`, payload).pipe(
      tap(res => this.persist(res))
    );
  }

  logout(): void {
    localStorage.removeItem(STORAGE_KEY);
    this.current$.next(null);
  }

  get token(): string | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    try { return JSON.parse(raw).token || null; } catch { return null; }
  }

  get currentUser(): AuthUser | null {
    return this.current$.value;
  }

  get isAdmin(): boolean {
    return this.current$.value?.role === 'admin';
  }

  get isAuthenticated(): boolean {
    return !!this.token;
  }

  private persist(res: LoginResponse) {
    const user: AuthUser = {
      ...res.user,
      role: res.user.email === 'admin@gmail.com' ? 'admin' : (res.user.role || 'user'),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ token: res.token, user }));
    this.current$.next(user);
  }

  private restoreUser(): AuthUser | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    try { return JSON.parse(raw).user || null; } catch { return null; }
  }
}

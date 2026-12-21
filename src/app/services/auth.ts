import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { AuthUser } from '../models/auth-user';
import { switchMap, map} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private apiUrl =
    'https://controllerbasedsalesapi-production.up.railway.app/api/auth';

  currentUser = signal<AuthUser | null>(null);
  csrfToken = signal<string | null>(null);          //Saves anti forgery token.

  getCurrentUser(): Observable<AuthUser> {

    return this.http.get<AuthUser>(
      `${this.apiUrl}/me`,
      {
        withCredentials: true
      }
    ).pipe(
      tap(user => {
        this.currentUser.set(user);
      })
    );

  }

  getCsrfToken(): Observable<{ requestToken: string }> {

    return this.http.get<{ requestToken: string }>(
      'https://controllerbasedsalesapi-production.up.railway.app/api/antiforgery/token',
      {
        withCredentials: true
      }
    ).pipe(
      tap(response => {
        this.csrfToken.set(response.requestToken);
      })
    );

  }

  hasRole(role: string): boolean {
    return this.currentUser()?.roles.includes(role) ?? false;
  }

  login(email: string, password: string): Observable<void> {

    return this.http.post<void>(
      'https://controllerbasedsalesapi-production.up.railway.app/auth/login?useCookies=true',
      {
        email,
        password
      },
      {
        withCredentials: true
      }
    );

  }

  logout(): Observable<void> {
  return this.http.post<void>(
    `https://controllerbasedsalesapi-production.up.railway.app/api/auth/logout`,
    {},
    { withCredentials: true }
  ).pipe(
    tap(() => {
      this.currentUser.set(null);
      this.csrfToken.set(null);
    })
  );
}

  restoreSession(): Observable<AuthUser> {
    return this.getCurrentUser().pipe(
      switchMap(user =>
        this.getCsrfToken().pipe(
          map(() => user)
        )
      )
    );
  }

}
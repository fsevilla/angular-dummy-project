import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  authState: BehaviorSubject<boolean> = new BehaviorSubject(false);

  getToken(): string {
    return localStorage.getItem('token') ?? '';
  }

  setToken(token: string): void {
    this.authState.next(true);
    localStorage.setItem('token', token);
  }

  deleteToken() {
    this.authState.next(false);
    localStorage.removeItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}

import { Component } from '@angular/core';
import { AuthService } from '../../shared/services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {
    const token = 'abc123'; // enviar credenciales y obtener token
    this.authService.setToken(token);
    // Redirigir a users
    this.router.navigateByUrl('/users');
  }
}

import { Component } from '@angular/core';
import User from '../../models/User';
import LoginService from '../../services/LoginSerivce';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {

  public user: User = {
    userName: '',
    password: ''
  }
  constructor(private _loginService: LoginService, private router: Router) {}

  login(): void {
    this._loginService.login(this.user).then(response => {
      localStorage.setItem('token', response);
      this.router.navigate(['/perfil']);

    }).catch(error => {
      console.error('Login error:', error);
    });
  }
}

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../Servidor/auth-service';

@Component({
  selector: 'app-landing',
  imports: [],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing{


  constructor(private router: Router, private authService: AuthService) { }  

  Login() {
    this.router.navigate(['login']);
  }

  Registro() {
    this.router.navigate(['registro']);
  }

  isLogged() {
    return this.authService.isLogged();
  }

}

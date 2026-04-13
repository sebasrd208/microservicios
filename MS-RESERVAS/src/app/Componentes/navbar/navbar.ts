import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../Servidor/auth-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  constructor(private router: Router, public auth: AuthService) { }

  logout() {
    Swal.fire({
      title: 'CERRAR SESIÓN',
      text: '¿Estas seguro de cerrar sesión?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Cerrar sesión',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire('HECHO', 'Cerraste sesión exitosamente', 'success');
        this.auth.logout();
        this.router.navigate(['login']);
      }
    });
  }  
  
  get username() {
    return localStorage.getItem('username');
  }

  registro() {
    this.router.navigate(['registro']);
  }
}

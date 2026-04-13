import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../Servidor/auth-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  constructor(private router: Router, public auth: AuthService) { }

  username = '';
  password = '';
  showPassword: boolean = false;

  login() {
    this.auth.login(this.username, this.password).subscribe({
      next: () => {
        Swal.fire({
          title: 'ACCESO EXITOSO',
          text: 'Inicio de sesión exitosa.',
          icon: 'success',
          showConfirmButton: false,
          timer: 2000,
        }).then(() => {
          this.auth.saveSession(this.username, this.password);
          localStorage.setItem('username', this.username);
          this.router.navigate(['/listar-habitaciones']);
        });
      },
      error: () =>{
        Swal.fire({
          title: 'ACCESO DENEGACO',
          text: 'Datos de acceso incorrectos.',
          icon: 'error',
          showConfirmButton: false,
          timer: 2000,
        })
      }      
    });
  }

  registro() {
    this.router.navigate(['registro']);
  }
}

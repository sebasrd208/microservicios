import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../Servidor/auth-service';
import { Rol } from '../../Modelos/usuarios';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-registros',
  imports: [FormsModule],
  templateUrl: './registros.html',
  styleUrl: './registros.css',
})
export class Registros {
  username = '';
  password = '';
  rol = '';
  confirm = '';
  showPassword: boolean = false;

  constructor(private router: Router, private auth: AuthService) { }

  registrar() {
    if (this.password !== this.confirm) {
      Swal.fire('ADVERTENCIA', 'Las contraseñas no coinciden', 'warning');
      return;
    }

    const usuario = {
      username: this.username,
      password: this.password,
      rol: Rol.USER,
    };

    this.auth.registrar(usuario).subscribe({
      next: () => {
        Swal.fire({
          title: 'REGISTRO EXITOSO',
          text: 'El usuario se guardo con éxito, inicia sesión',
          icon: 'success',
          timer: 3000,
          showConfirmButton: false
        }).then(() => {
          if(this.isLogged()==true){
             this.router.navigate(['listar-habitaciones']);             
          }else{
             this.router.navigate(['login']);
          }
        });
      }, error: (err) => {
        console.log("Error: "+err)
        Swal.fire('Error', 'Error al registrar usuario', 'error');
      }
    });
  }

  login() {
    this.router.navigate(['login']);
  }

  isLogged() {
    return this.auth.isLogged();
  }
}

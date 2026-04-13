import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Servidor } from '../../Servidor/servidor';
import { Estado, HuespedesRequest, TipoIdentificacion } from '../../Modelos/huespedes';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-guardar-huespedes',
  imports: [FormsModule],
  templateUrl: './guardar-huespedes.html',
  styleUrl: './guardar-huespedes.css',
})

export class GuardarHuespedes {

  huesped: HuespedesRequest = {
    nombre: '',
    email: '',
    telefono: '',
    identificacion: TipoIdentificacion.INE,
    estatus: Estado.ACTIVO
  }

  constructor(private router: Router, private servidor: Servidor) { }

  registrar() {
    if (!this.huesped.nombre || !this.huesped.email || !this.huesped.telefono) {
      Swal.fire('Error', 'Completa todos los campos', 'error');
      return;
    }
            
    this.servidor.guardarHuesped(this.huesped).subscribe({
      next: () => {
        Swal.fire('Éxito', 'Huesped registrado correctamente', 'success');
        this.router.navigate(['listar-huespedes']);
      },
      error: (err) => {
        if (err.status === 401) {
          Swal.fire('Error', 'No estas autenticado', 'error');
        } else if (err.status === 403) {
          Swal.fire('Sin permiso', 'No tienes permiso de ADMINISTRADOR', 'error');
        } else{
          Swal.fire('Error', 'No se pudo registrar', 'error');
        }
      }
    });
  }
}
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EstadoHabitacion, HabitacionRequest, TipoHabitacion } from '../../Modelos/habitaciones';
import { Router } from '@angular/router';
import { Servidor } from '../../Servidor/servidor';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-guardar-habitaciones',
  imports: [FormsModule],
  templateUrl: './guardar-habitaciones.html',
  styleUrl: './guardar-habitaciones.css',
})
export class GuardarHabitaciones {

  habitacion: HabitacionRequest = {
    numHabitacion: 0,
    precio: 0,
    capacidad: 0,
    piso: 0,
    tipo: TipoHabitacion.DOBLE,
    status: EstadoHabitacion.DISPONIBLE,
    descripcion: ''
  }

  constructor(private router: Router, private servidor: Servidor) { }

  registrar() {
    if (!this.habitacion.numHabitacion || !this.habitacion.precio || !this.habitacion.capacidad 
      || !this.habitacion.piso || !this.habitacion.descripcion) {
      Swal.fire('Error', 'Completa todos los campos', 'error');
      return;
    }
            
    this.servidor.guardarHabitacion(this.habitacion).subscribe({
      next: () => {
        Swal.fire('Éxito', 'Habitacion registrada correctamente', 'success');
        this.router.navigate(['listar-habitaciones']);
      },
      error: (err) => {
        if (err.status === 401) {
          Swal.fire('Error', 'No estas autenticado', 'error');
        } else if (err.status === 403) {
          Swal.fire('Sin permiso', 'No tienes permiso de ADMINISTRADOR', 'error');
        } else if (err.status === 409) {
          Swal.fire('ERROR AL REGISTRAR', 'La habitación ya existe', 'error');
        } else{
          Swal.fire('Error', 'No se pudo registrar', 'error');
        }
      }
    });
  }
}

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ReservasRequest } from '../../Modelos/reservas';
import { Router } from '@angular/router';
import { Servidor } from '../../Servidor/servidor';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-guardar-reservas',
  imports: [FormsModule],
  templateUrl: './guardar-reservas.html',
  styleUrl: './guardar-reservas.css',
})
export class GuardarReservas {

  constructor(private router: Router, private servidor: Servidor) { }

  reserva: ReservasRequest = {
    idHuesped: 0,
    habitaciones: [
      {
        idHabitacion: 0,
        noches: 0
      }
    ]
  };

  registrar() {
    const habitacionesInvalidas = this.reserva.habitaciones.some(
      h => h.idHabitacion == null || h.noches == null || h.idHabitacion <= 0 || h.noches <= 0
    );

    if (!this.reserva.idHuesped || habitacionesInvalidas) {
      Swal.fire('Error', 'Completa todos los campos correctamente', 'error');
      return;
    }
    
    const payload: ReservasRequest = {
      idHuesped: Number(this.reserva.idHuesped),
      habitaciones: this.reserva.habitaciones.map(h => ({
        idHabitacion: Number(h.idHabitacion),
        noches: Number(h.noches)
      }))
    };

    this.servidor.guardarReserva(payload).subscribe({
      next: () => {
        Swal.fire('Éxito', 'Huésped registrado correctamente', 'success');
        this.router.navigate(['listar-reservas']);
      },
      error: (err) => {
        console.log('Error al enviar reserva:', payload, err); // esto ayuda a depurar
        Swal.fire('Error', 'No se pudo registrar', 'error');
      }
    });
  }
}

import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Servidor } from '../../Servidor/servidor';
import { DetalleReserva, ReservasResponse } from '../../Modelos/reservas';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-listar-reservas',
  imports: [FormsModule, CommonModule],
  templateUrl: './listar-reservas.html',
  styleUrl: './listar-reservas.css',
})
export class ListarReservas implements OnInit {

  ngOnInit(): void {
    this.listar();
  }

  constructor(private router: Router, private servidor: Servidor) { }

  reservas: ReservasResponse[] = [];
  sortColumn: keyof ReservasResponse | string = 'id';
  sortDirection: 'asc' | 'desc' = 'asc';

  listar() {
    this.servidor.listarReservas().subscribe({
      next: (data) => {
        this.reservas = data;
      },
      error: () => {
        Swal.fire('Error', 'No se pudieron cargar las reservas', 'error');
      },
    });
  }  

  guardar() {
    this.router.navigate(['guardar-reserva']);
  }

  eliminar(id: number) {
    Swal.fire({
      title: '¿Eliminar reserva?',
      text: 'Esta accion no se puede deshacer',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Si, eliminar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        this.servidor.eliminarReserva(id).subscribe({
          next: () => {
            Swal.fire('Eliminado', 'Reserva eliminada correctamente', 'success');
            this.listar();
          },
          error: (error) => {
            if (error.status === 403) {
              Swal.fire('Error', 'No tienes permiso de ADMINISTRADOR', 'warning');
              return;
            }
            Swal.fire('Error', 'No se pudo eliminar', 'error');
          },
        });
      }
    })
  }

  cancelar(id: number) {
    Swal.fire({
      title: '¿Cancelar reserva?',
      text: 'Esta accion no se puede deshacer',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Si, eliminar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        this.servidor.cancelarReserva(id).subscribe({
          next: () => {
            Swal.fire('Eliminado', 'Reserva eliminada correctamente', 'success');
            this.listar();
          },
          error: (error) => {
            if (error.status === 403) {
              Swal.fire('Error', 'No tienes permiso de ADMINISTRADOR', 'warning');
              return;
            }
            console.log("Error: " + error)
            Swal.fire('Error', 'No se pudo eliminar', 'error');
          },
        });
      }
    })
  }

  usar(id: number) {
    this.servidor.enviarReserva(id).subscribe({
      next: () => {        
        this.listar();
      },
      error: (error) => {
        if (error.status === 403) {
          Swal.fire('Error', 'No tienes permiso de ADMINISTRADOR', 'warning');
          return;
        }else{
          Swal.fire('Error', 'No se pudo eliminar', 'error');
        }
      },
    });
  }

  confirmar(id: number) {
    this.servidor.confirmarReserva(id).subscribe({
      next: () => {
        this.listar();
      },
      error: (error) => {
        if (error.status === 403) {
          Swal.fire('Error', 'No tienes permiso de ADMINISTRADOR', 'warning');
          return;
        }else{
          Swal.fire('Error', 'No se pudo eliminar', 'error');
        }
      },
    });
  }

  desocupar(id: number) {
    this.servidor.desocuparReserva(id).subscribe({
      next: () => {        
        this.listar();
      },
      error: (error) => {
        if (error.status === 403) {
          Swal.fire('Error', 'No tienes permiso de ADMINISTRADOR', 'warning');
          return;
        }else{
          Swal.fire('Error', 'No se pudo desocupar', 'error');
        }
      },
    })
  }

  ordenarReservas(columna: keyof ReservasResponse | string) {
    if (this.sortColumn === columna) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = columna;
      this.sortDirection = 'asc';
    }

    this.reservas.sort((a, b) => {
      let valA: any;
      let valB: any;

      // Manejo de campos de DetalleReserva
      if (columna === 'idHabitacion' || columna === 'noches' || columna === 'precioUnitario' || columna === 'subtotal') {
        valA = a.detalles.length ? Math.min(...a.detalles.map(d => d[columna as keyof DetalleReserva] || 0)) : 0;
        valB = b.detalles.length ? Math.min(...b.detalles.map(d => d[columna as keyof DetalleReserva] || 0)) : 0;
      } else {
        valA = a[columna as keyof ReservasResponse];
        valB = b[columna as keyof ReservasResponse];
      }

      if (typeof valA === 'string' && typeof valB === 'string') {
        return this.sortDirection === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
      } else {
        return this.sortDirection === 'asc' ? (valA as number) - (valB as number) : (valB as number) - (valA as number);
      }
    });
  }

}

import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { Servidor } from '../../Servidor/servidor';
import { EstadoHabitacion, HabitacionResponse, TipoHabitacion } from '../../Modelos/habitaciones';

@Component({
  selector: 'app-listar-habitaciones',
  imports: [FormsModule, CommonModule],
  templateUrl: './listar-habitaciones.html',
  styleUrl: './listar-habitaciones.css',
})

export class ListarHabitaciones implements OnInit {

  ngOnInit(): void {
    this.listar();
  }

  constructor(private router: Router, private servidor: Servidor) { }

  habitaciones: HabitacionResponse[] = [];
  habitacionesFiltrados: HabitacionResponse[] = [];
  idBusqueda: number = 0;
  filtro = { disponibles: '' as EstadoHabitacion | '' };
  filtroTipo = { tipo: '' as TipoHabitacion | '' };
  estados = Object.values(EstadoHabitacion).filter(e => e !== EstadoHabitacion.MANTENIMIENTO);
  tipos = Object.values(TipoHabitacion);
  sortColumn: keyof HabitacionResponse = 'idHabitacion';
  sortDirection: 'asc' | 'desc' = 'asc';

  listar() {
    this.servidor.listarHabitaciones().subscribe({
      next: (data) => {
        this.habitacionesFiltrados = data.filter(h =>
          h.status === EstadoHabitacion.DISPONIBLE || h.status === EstadoHabitacion.OCUPADA
        );

        this.habitaciones = [...this.habitacionesFiltrados];        
      },
      error: () => {
        Swal.fire('Error', 'No se pudieron cargar los huespedes', 'error');
      },
    });
  }  

  guardar() {
    this.router.navigate(['guardar-habitaciones']);
  }

  eliminar(id: number) {
    Swal.fire({
      title: '¿Eliminar habitación?',
      text: 'Esta accion no se puede deshacer',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Si, eliminar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        this.servidor.eliminarHabitacion(id).subscribe({
          next: () => {
            Swal.fire('Eliminado', 'Habitación eliminado correctamente', 'success');
            this.listar();
          },
          error: (error) => {
            if (error.status === 403) {
              Swal.fire('Error', 'No tienes permiso de ADMINISTRADOR', 'error');
              return;
            }
            Swal.fire('Error', 'No se pudo eliminar', 'error');
          },
        });
      }
    })
  }

  filtrarHabitaciones() {
    const estado = this.filtro.disponibles;

    this.habitaciones = this.habitacionesFiltrados.filter(t => {
      return !estado || t.status === estado;
    });
  }

  filtrarTipos() {
    const tipo = this.filtroTipo.tipo;

    this.habitaciones = this.habitacionesFiltrados.filter(t => {
      return !tipo || t.tipo === tipo;
    });
  }

  ordenarHabitaciones(columna: keyof HabitacionResponse) {
    if (this.sortColumn === columna) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = columna;
      this.sortDirection = 'asc';
    }

    this.habitaciones.sort((a, b) => {
      const valA = a[columna];
      const valB = b[columna];

      if (typeof valA === 'string' && typeof valB === 'string') {
        return this.sortDirection === 'asc'
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      } else {
        return this.sortDirection === 'asc'
          ? (valA as number) - (valB as number)
          : (valB as number) - (valA as number);
      }
    });
  }

  buscar() {
    if (!this.idBusqueda) {
      this.listar();
      return;
    }

    if (this.idBusqueda <= 0) {
      Swal.fire('Error', 'Ingresa un ID válido', 'error');
      return;
    }

    this.servidor.buscarHabitacion(this.idBusqueda).subscribe({
      next: (habitacion) => {
        this.habitaciones = [habitacion];
      },
      error: (err) => {
        if (err.status === 404) {
          Swal.fire('No encontrado', 'El huesped con ese ID no existe', 'info');
        } else if (err.status === 401) {
          Swal.fire('No autenticado', 'Debes iniciar sesión', 'warning');
        } else if (err.status === 403) {
          Swal.fire('Sin permiso', 'No tienes acceso a esta operacion', 'error');
        } else {
          Swal.fire('Error', 'Error generico de busqueda', 'error');
        }
      },
    });
  }
}

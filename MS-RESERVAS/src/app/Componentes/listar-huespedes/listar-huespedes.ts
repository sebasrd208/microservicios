import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Servidor } from '../../Servidor/servidor';
import { Estado, HuespedesResponse, TipoIdentificacion } from '../../Modelos/huespedes';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-listar-huespedes',
  imports: [FormsModule, CommonModule],
  templateUrl: './listar-huespedes.html',
  styleUrl: './listar-huespedes.css',
})

export class ListarHuespedes implements OnInit {

  ngOnInit(): void {
    this.listar();
  }

  constructor(private router: Router, private servidor: Servidor) { }

  huespedes: HuespedesResponse[] = [];
  huespedesFiltrados: HuespedesResponse[] = [];
  idBusqueda: number = 0;
  filtro = { activos: '' as Estado | '' };
  filtroDoc = { tipo: '' as TipoIdentificacion | '' };
  estados = Object.values(Estado);
  tipos = Object.values(TipoIdentificacion);
  sortColumn: keyof HuespedesResponse = 'idHuesped';
  sortDirection: 'asc' | 'desc' = 'asc';


  listar() {
    this.servidor.listarHuespedes().subscribe({
      next: (data) => {
        console.log("Huespedes: " + data);
        this.huespedes = data;
        this.huespedesFiltrados = data;
        this.huespedes = data.filter(h => h.estatus === Estado.ACTIVO);
      },
      error: () => {
        Swal.fire('Error', 'No se pudieron cargar los huespedes', 'error');
      },
    });
  }

  guardar() {
    this.router.navigate(['guardar-huespedes']);
  }

  eliminar(id: number) {
    Swal.fire({
      title: '¿Eliminar huésped?',
      text: 'Esta accion no se puede deshacer',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Si, eliminar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        this.servidor.eliminarHuesped(id).subscribe({
          next: () => {
            Swal.fire('Eliminado', 'Huésped eliminado correctamente', 'success');
            this.listar();
          },
          error: (error) => {
            if (error.status === 404) {
              Swal.fire('No encontrado', 'El huesped con ese ID no existe', 'info');
            } else if (error.status === 401) {
              Swal.fire('No autenticado', 'Debes iniciar sesión', 'warning');
            } else if (error.status === 403) {
              Swal.fire('Sin permiso', 'No tienes permiso de ADMINISTRADOR', 'warning');
            } else {
              Swal.fire('Error', 'No se pudo eliminar', 'error');
            }
          },
        });
      }
    })
  }

  filtrarHuespedes() {
    const estado = this.filtro.activos;

    this.huespedes = this.huespedesFiltrados.filter(t => {
      return !estado || t.estatus === estado;
    });
  }

  filtrarDocumentos() {
    const tipo = this.filtroDoc.tipo;

    this.huespedes = this.huespedesFiltrados.filter(t => {
      return !tipo || t.identificacion === tipo;
    });
  }

  ordenarHuespedes(columna: keyof HuespedesResponse) {
    if (this.sortColumn === columna) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = columna;
      this.sortDirection = 'asc';
    }

    this.huespedes.sort((a, b) => {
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

    this.servidor.buscarHuesped(this.idBusqueda).subscribe({
      next: (huesped) => {
        this.huespedes = [huesped];
      },
      error: (err) => {
        if (err.status === 404) {
          Swal.fire('No encontrado', 'El huesped con ese ID no existe', 'info');
        } else if (err.status === 401) {
          Swal.fire('No autenticado', 'Debes iniciar sesión', 'warning');
        } else if (err.status === 403) {
          Swal.fire('Sin permiso', 'No tienes permiso de ADMINISTRADOR', 'error');
        } else {
          Swal.fire('Error', 'Error generico de busqueda', 'error');
        }
      },
    });
  }
}
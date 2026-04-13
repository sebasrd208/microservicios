import { Injectable } from '@angular/core';
import { HabitacionRequest, HabitacionResponse } from '../Modelos/habitaciones';
import { HttpClient } from '@angular/common/http';
import { HuespedesRequest, HuespedesResponse } from '../Modelos/huespedes';
import { ReservasRequest, ReservasResponse } from '../Modelos/reservas';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})

export class Servidor {
  
  constructor(private http: HttpClient) { }

  url = 'http://localhost:8090';

  //HUESPEDES
  listarHuespedes() {
    return this.http.get<HuespedesResponse[]>(this.url + '/huespedes');
  }  

  guardarHuesped(cliente: HuespedesRequest) {
    return this.http.post<HuespedesResponse>(this.url + '/huespedes', cliente);
  }

  editarHuesped(id: number, dto: HuespedesRequest): Observable<HuespedesResponse> {
    return this.http.put<HuespedesResponse>(this.url + "/huespedes/" + id, dto);
  }

  buscarHuesped(id: number) {
    return this.http.get<HuespedesResponse>(this.url + '/huespedes/' + id);
  }

  eliminarHuesped(id: number) {
    return this.http.delete(this.url + '/huespedes/' + id);
  }

  //HABITACIONES
  listarHabitaciones() {
    return this.http.get<HabitacionResponse[]>(this.url + '/habitaciones');
  }

  guardarHabitacion(producto: HabitacionRequest) {
    return this.http.post<HabitacionResponse>(this.url + '/habitaciones', producto);
  }

  editarHabitacion(id: number, dto: HabitacionRequest): Observable<HabitacionResponse> {
    return this.http.put<HabitacionResponse>(this.url + "/habitaciones/" + id, dto);
  }

  buscarHabitacion(id: number) {
    return this.http.get<HabitacionResponse>(this.url + '/habitaciones/' + id);
  }

  eliminarHabitacion(id: number) {
    return this.http.delete(this.url + '/habitaciones/' + id);
  }

  //RESERVAS
  listarReservas() {
    return this.http.get<ReservasResponse[]>(this.url + '/reservas');
  }

  guardarReserva(orden: ReservasRequest) {
    return this.http.post<ReservasResponse>(this.url + '/reservas', orden);
  }

  desocuparReserva(id: number) {
    return this.http.put<ReservasResponse>(this.url + '/reservas/' + id + '/desocupar', {});
  }

  enviarReserva(id: number) {
    return this.http.put<ReservasResponse>(this.url + '/reservas/' + id + '/usar', {});
  }

  confirmarReserva(id: number) {
    return this.http.put<ReservasResponse>(this.url + '/reservas/' + id + '/confirmar', {});
  }

  cancelarReserva(id: number) {
    return this.http.put<ReservasResponse>(this.url + '/reservas/' + id + '/cancelar', {});
  }

  eliminarReserva(id: number) {
    return this.http.delete(this.url + '/reservas/' + id + '/eliminar');
  }
}

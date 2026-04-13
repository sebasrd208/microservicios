import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Rol, Usuarios } from '../Modelos/usuarios';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  constructor(private http: HttpClient) { }

  url = 'http://localhost:8090';

  registrar(usuario: Usuarios) {
    return this.http.post(this.url + '/usuarios/registro', usuario);
  }

  login(username: string, password: string) {
    const headers = new HttpHeaders({
      Authorization: 'Basic ' + btoa(username + ':' + password),
    });
    
    return this.http.get(this.url + '/huespedes', { headers });
  }

  saveSession(username: string, password: string) {
    localStorage.setItem('auth', btoa(username + ':' + password));
  }

  getAuthHeader() {
    const token = localStorage.getItem('auth');
    return {
      Authorization: 'Basic ' + token,
    };
  }

  logout() {
    localStorage.removeItem('auth');
  }

  isLogged() {
    return localStorage.getItem('auth') != null;
  }
 
}

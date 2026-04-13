import { Routes } from '@angular/router';
import { Landing } from './Componentes/landing/landing';
import { Login } from './Componentes/login/login';
import { Registros } from './Componentes/registros/registros';
import { ListarHuespedes } from './Componentes/listar-huespedes/listar-huespedes';
import { GuardarHuespedes } from './Componentes/guardar-huespedes/guardar-huespedes';
import { authGuard } from './Guards/auth-guard';
import { ListarHabitaciones } from './Componentes/listar-habitaciones/listar-habitaciones';
import { GuardarHabitaciones } from './Componentes/guardar-habitaciones/guardar-habitaciones';
import { ListarReservas } from './Componentes/listar-reservas/listar-reservas';
import { GuardarReservas } from './Componentes/guardar-reservas/guardar-reservas';

export const routes: Routes = [

    {
        path: '',
        component: Landing
    },
    {
        path: 'login',
        component: Login
    }, {
        path: 'registro',
        component: Registros
    },
    {
        path: 'listar-huespedes',
        component: ListarHuespedes
    },
    {
        path: 'guardar-huespedes',
        component: GuardarHuespedes,
        canActivate: [authGuard],
    },
    {
        path: 'listar-habitaciones',
        component: ListarHabitaciones,
        canActivate: [authGuard],
    },
    {
        path: 'guardar-habitaciones',
        component: GuardarHabitaciones,
        canActivate: [authGuard],
    },    
    {
        path: 'listar-reservas',
        component: ListarReservas,
        canActivate: [authGuard],
    },
    {
        path: 'guardar-reserva',
        component: GuardarReservas,
        canActivate: [authGuard],
    },
    {
        path: '**',
        redirectTo: '',
    },
];

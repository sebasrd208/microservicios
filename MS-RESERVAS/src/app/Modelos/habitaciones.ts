export enum TipoHabitacion {
    SIMPLE = 'SIMPLE',
    DOBLE = 'DOBLE',
    SUITE = 'SUITE'
}

export enum EstadoHabitacion {
    DISPONIBLE = 'DISPONIBLE',
    OCUPADA = 'OCUPADA',
    MANTENIMIENTO = 'MANTENIMIENTO'
}

export interface HabitacionRequest {
    numHabitacion: number;
    precio: number;
    capacidad: number;
    piso: number;
    tipo: TipoHabitacion;
    status: EstadoHabitacion;
    descripcion: string;
}

export interface HabitacionResponse {
    idHabitacion: number;
    numHabitacion: number;
    precio: number;
    capacidad: number;
    piso: number;
    tipo: TipoHabitacion;
    status: EstadoHabitacion;
    descripcion: string;
}
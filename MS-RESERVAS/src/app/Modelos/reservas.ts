export interface DetalleReserva {
    idHabitacion: number;
    noches: number;
    precioUnitario: number;
    subtotal: number;
}

export interface Habitacion {
    idHabitacion: number;
    noches: number;
}

export interface HabitacionResponse {
    idHabitacion: number;
    numHabitacion: number;
    precio: number;
    capacidad: number;
    piso: number;
    descripcion: string;
    tipo: string;
    status: string;
}

export interface Huesped{    
    nombre: string;
    mail: string;
    telefono: string;
    identificacion: string;
    estatus: string;
}

export interface ReservasRequest{
    idHuesped: number;
    habitaciones: Habitacion[];
}

export interface ReservasResponse {
  id: number;
  idHuesped: number;
  total: number;
  estatus: string;
  fecha: string;
  detalles: DetalleReserva[];
}
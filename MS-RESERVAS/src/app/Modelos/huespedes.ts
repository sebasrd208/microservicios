export enum TipoIdentificacion {
    INE = 'INE',
    PASAPORTE = 'PASAPORTE'
}

export enum Estado {
    ACTIVO = 'ACTIVO',
    INACTIVO = 'INACTIVO'
}

export interface HuespedesRequest {
    nombre: string;
    email: string;
    telefono: string;
    identificacion: TipoIdentificacion;
    estatus: Estado;
}

export interface HuespedesResponse {
    idHuesped: number;
    nombre: string;
    email: string;
    telefono: string;
    identificacion: string;
    estatus: string;
}
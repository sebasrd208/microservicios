package com.example.reservaciones.dto;

import lombok.Data;

@Data
public class DetalleReservaDTO {

    private int idHabitacion;
    private int noches;
    private Double precioUnitario;
    private Double subtotal;
}

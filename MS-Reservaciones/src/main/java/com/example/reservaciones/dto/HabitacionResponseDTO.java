package com.example.reservaciones.dto;

import lombok.Data;

@Data
public class HabitacionResponseDTO {

    private int idHabitacion;
    private int numHabitacion;
    private double precio;
    private int capacidad;
    private int piso;
    private String descripcion;
    private String tipo;
    private String status;
}

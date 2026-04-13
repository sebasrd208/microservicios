package com.example.habitaciones.entity;

import lombok.*;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
@Table(name = "MS_HABITACIONES")
@Data
public class Habitaciones {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idHabitacion;

    private int numHabitacion;
    private double precio;
    private int capacidad;
    private int piso;
    private String descripcion;

    @Enumerated(EnumType.STRING)
    private TipoHabitacion tipo;
    @Enumerated(EnumType.STRING)
    private EstadoHabitacion status;

}

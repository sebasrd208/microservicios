package com.example.habitaciones.dto;

import com.fasterxml.jackson.annotation.*;
import com.example.habitaciones.entity.*;
import jakarta.persistence.*;
import lombok.*;

@Data
@JsonPropertyOrder({"idHabitacion", "numHabitacion", "precio", "capacidad", "piso", "descripcion", "status"})
public class HabitacionResponseDTO {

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

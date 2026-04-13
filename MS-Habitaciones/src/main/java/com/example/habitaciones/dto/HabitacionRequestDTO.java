package com.example.habitaciones.dto;

import lombok.*;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import com.example.habitaciones.entity.*;

@Data
public class HabitacionRequestDTO {

    @NotNull(message = "El número de habitación es obligatorio")
    private int numHabitacion;

    @NotNull(message = "El precio es obligatorio")
    @Min(value = 0, message = "El precio no puede ser negativo")
    private double precio;

    @NotNull(message = "La capacidad es obligatorio")
    @Min(value = 0, message = "La capacidad no puede ser negativa")
    private int capacidad;

    @NotNull(message = "El numero de piso es obligatorio")
    private int piso;

    @NotNull(message = "El tipo de habitación es obligatorio")
    @Enumerated(EnumType.STRING)
    private TipoHabitacion tipo;

    @NotNull(message = "El status de la habitación es obligatorio")
    @Enumerated(EnumType.STRING)
    private EstadoHabitacion status;

    @NotBlank(message = "La descripción es obligatoria")
    @Size(min = 10, max = 500, message = "La descripción debe tener entre 10 y 500 caracteres")
    private String descripcion;

}
package com.example.reservaciones.dto;

import lombok.Data;

import java.util.List;

@Data
public class ReservasRequestDTO {

    private int idHuesped;
    private List<HabitacionesDTO> habitaciones;
}

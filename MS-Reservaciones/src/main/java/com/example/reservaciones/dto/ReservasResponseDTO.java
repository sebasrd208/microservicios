package com.example.reservaciones.dto;

import lombok.*;
import java.time.*;
import java.util.*;

@Data
public class ReservasResponseDTO {

    private int id;
    private int idHuesped;
    private Double total;
    private String estatus;
    private LocalDateTime fecha;
    private List<DetalleReservaDTO> detalles;
}

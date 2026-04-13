package com.example.reservaciones.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.*;
import java.util.List;

@Entity
@Table(name = "MS_RESERVACIONES")
@Data
public class Reservaciones {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idReservacion;
    private LocalDate fechaInicio;
    private LocalDate fechaFin;
    private double total;
    @Enumerated(EnumType.STRING)
    private EstadoReservacion estatus;
    private LocalDateTime fecha;
    private int huespedId;
    private int habitacionId;

    @OneToMany(mappedBy = "reserva", cascade = CascadeType.ALL)
    private List<DetalleReserva> detalles;

    @PrePersist
    public void prePersist() {
        this.fecha = LocalDateTime.now();
        this.estatus = EstadoReservacion.PENDIENTE;
    }
}

package com.example.reservaciones.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "DETALLE_RESERVA")
@Data
public class DetalleReserva {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private int idHabitacion;
    private int noches;
    private Double precioUnitario;
    private Double subtotal;

    @ManyToOne
    @JoinColumn(name = "id_reserva")
    private Reservaciones reserva;
}

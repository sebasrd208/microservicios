package com.example.huespedes.entity;

import lombok.*;
import java.time.*;
import jakarta.persistence.*;
import org.hibernate.annotations.*;

@Entity
@Table(name = "MS_HUESPEDES")
@Data
public class Huespedes {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idHuesped;

    private String nombre;
    @Column(unique = true)
    private String email;
    private String telefono;

    @CreationTimestamp
    private LocalDate fechaRegistro;

    @Enumerated(EnumType.STRING)
    private TipoIdentificacion identificacion;
    @Enumerated(EnumType.STRING)
    private Estado estatus;

}

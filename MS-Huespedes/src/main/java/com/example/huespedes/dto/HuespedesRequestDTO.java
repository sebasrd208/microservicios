package com.example.huespedes.dto;

import jakarta.validation.constraints.*;
import com.example.huespedes.entity.*;
import jakarta.persistence.*;
import lombok.*;

@Data
public class HuespedesRequestDTO {

    @NotNull(message = "El nombre es necesariamente necesario")
    private String nombre;

    @NotNull(message = "El email es necesariamente necesario")
    @Email(message = "Se necesita un formato de correo")
    private String email;

    @Pattern(regexp = "\\d+", message = "El teléfono solo puede contener números")
    @NotNull(message = "El teléfono es necesariamente necesario")
    private String telefono;

    @Enumerated(EnumType.STRING)
    private TipoIdentificacion identificacion;

    @Enumerated(EnumType.STRING)
    private Estado estatus;
}

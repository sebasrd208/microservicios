package com.example.huespedes.dto;

import com.fasterxml.jackson.annotation.*;
import lombok.*;

@Data
@JsonPropertyOrder({"idHuesped", "nombre", "email", "telefono", "identificacion", "estatus"})
public class HuespedesResponseDTO {

    private int idHuesped;
    private String nombre;
    private String email;
    private String telefono;
    private String identificacion;
    private String estatus;

}

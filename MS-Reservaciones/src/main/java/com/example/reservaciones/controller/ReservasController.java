package com.example.reservaciones.controller;

import org.springframework.http.*;
import com.example.reservaciones.dto.*;
import com.example.reservaciones.service.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.*;

@RestController
@RequestMapping("reservas")
public class ReservasController {

    @Autowired
    ReservasService service;

    @GetMapping
    public ResponseEntity<?> listar(){
        return ResponseEntity.ok(service.listar());
    }

    @PostMapping
    public ResponseEntity<?> crear(@RequestBody ReservasRequestDTO request){
        return ResponseEntity.ok(service.crearOrden(request));
    }

    @PutMapping("/{id}/confirmar")
    public ResponseEntity<?> pagar(@PathVariable int id){
        return ResponseEntity.ok(service.confirmar(id));
    }

    @PutMapping("/{id}/usar")
    public ResponseEntity<?> enviar(@PathVariable int id){
        return ResponseEntity.ok(service.usar(id));
    }

    @PutMapping("/{id}/cancelar")
    public ResponseEntity<?> cancelar(@PathVariable int id){
        return ResponseEntity.ok(service.cancelar(id));
    }

    @PutMapping("/{id}/desocupar")
    public ResponseEntity<?> desocupar(@PathVariable int id){
        return ResponseEntity.ok(service.desocupar(id));
    }

    @DeleteMapping("/{id}/eliminar")
    public ResponseEntity<Void> eliminar(@PathVariable int id){
        service.eliminar(id);
        return ResponseEntity.noContent().build();
    }

}

package com.example.huespedes.controller;

import jakarta.validation.*;
import org.springframework.http.*;
import com.example.huespedes.dto.*;
import com.example.huespedes.service.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.*;

@RestController
@RequestMapping("huespedes")
public class HuespedesController {

    @Autowired
    HuespedesService service;

    @GetMapping
    public ResponseEntity<?> listar(){
        return ResponseEntity.ok(service.listar());
    }

    @GetMapping("activos")
    public ResponseEntity<?> listarActivos(){
        return ResponseEntity.ok(service.listarActivos());
    }

    @PostMapping
    public ResponseEntity<?> guardar(@Valid @RequestBody HuespedesRequestDTO dto){
        return ResponseEntity.status(HttpStatus.CREATED).body(service.guardar(dto));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> buscar(@PathVariable int id){
        return ResponseEntity.ok(service.buscarPorId(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> editar(@PathVariable int id, @Valid @RequestBody HuespedesRequestDTO dto){
        return ResponseEntity.ok(service.editar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable int id){
        service.eliminar(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/reactivar")
    public ResponseEntity<?> reactivar(@RequestParam int id){
        service.reactivar(id);
        return ResponseEntity.noContent().build();
    }
}

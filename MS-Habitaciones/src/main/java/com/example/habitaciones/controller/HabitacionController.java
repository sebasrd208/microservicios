package com.example.habitaciones.controller;

import jakarta.validation.*;
import org.springframework.http.*;
import com.example.habitaciones.dto.*;
import com.example.habitaciones.service.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("habitaciones")
public class HabitacionController {

    private final HabitacionService service;

    public HabitacionController(HabitacionService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<?> listar(){
        return ResponseEntity.ok(service.listar());
    }

    @PostMapping
    public ResponseEntity<?> guardar(@Valid @RequestBody HabitacionRequestDTO dto){
        return ResponseEntity.status(HttpStatus.CREATED).body(service.guardar(dto));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> buscar(@PathVariable int id){
        return ResponseEntity.ok(service.buscar(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> editar(@PathVariable int id, @Valid @RequestBody HabitacionRequestDTO dto){
        return ResponseEntity.ok(service.editar(id, dto));
    }

    @GetMapping("/disponibles")
    public ResponseEntity<?> disponibles(){
        return ResponseEntity.ok(service.disponibles());
    }

    @GetMapping("/ocupados")
    public ResponseEntity<?> ocupados(){
        return ResponseEntity.ok(service.ocupados());
    }

    @GetMapping("/mantenimiento")
    public ResponseEntity<?> mantenimiento(){
        return ResponseEntity.ok(service.mantenimiento());
    }

    @PutMapping("/ocupar-habitacion")
    public ResponseEntity<?> ocuparHabitacion(@RequestParam int id){
        return ResponseEntity.ok(service.ocuparHabitacion(id));
    }

    @PutMapping("/desocupar-habitacion")
    public ResponseEntity<?> desocuparHabitacion(@RequestParam int id){
        return ResponseEntity.ok(service.desocuparHabitacion(id));
    }

    @PutMapping("/{id}/descontar/{cantidad}")
    public ResponseEntity<?> descontarStock(@PathVariable int id, @PathVariable int cantidad){
        return ResponseEntity.ok(service.descontarCapacidad(id, cantidad));
    }

    @PutMapping("/{id}/reponer/{cantidad}")
    public ResponseEntity<?> reponerStock(@PathVariable int id, @PathVariable int cantidad){
        return ResponseEntity.ok(service.reponerCapacidad(id, cantidad));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable int id){
        service.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}

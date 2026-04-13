package com.example.reservaciones.feign;

import com.example.reservaciones.dto.*;
import org.springframework.cloud.openfeign.*;
import org.springframework.web.bind.annotation.*;

@FeignClient(name = "MS-Habitaciones", url = "http://localhost:8082/habitaciones")
public interface HabitacionFeignClient {

    @GetMapping("/{id}")
    HabitacionResponseDTO obtenerHabitacion(@PathVariable int id);

    @PutMapping("/ocupar-habitacion")
    HabitacionResponseDTO ocuparHabitacion(@RequestParam int id);

    @PutMapping("/desocupar-habitacion")
    HabitacionResponseDTO desocuparHabitacion(@RequestParam int id);

    @PutMapping("/{id}/descontar/{cantidad}")
    HabitacionResponseDTO descontarStock(@PathVariable int id, @PathVariable int cantidad);

}

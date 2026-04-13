package com.example.reservaciones.feign;

import org.springframework.cloud.openfeign.*;
import org.springframework.web.bind.annotation.*;

@FeignClient(name = "MS-Huespedes", url = "http://localhost:8081/huespedes")
public interface HuespedFeignClient {

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable int id);

    @PutMapping("/reactivar")
    public void reactivar(@RequestParam int id);

}

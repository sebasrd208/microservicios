package com.example.reservaciones.service;

import com.example.reservaciones.dto.HabitacionResponseDTO;
import com.example.reservaciones.feign.HabitacionFeignClient;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

@Service
public class HabitacionServiceClient {

    @Autowired
    HabitacionFeignClient habitacionClient;

    @CircuitBreaker(name = "habitacionService", fallbackMethod = "fallbackHabitacion")
    public HabitacionResponseDTO obtenerHabitacionSeguro(int id) {
        try {
            return habitacionClient.obtenerHabitacion(id);
        } catch(HttpClientErrorException.NotFound e) {
            return null;
        }
    }

    @CircuitBreaker(name = "habitacionService", fallbackMethod = "fallbackHabitacion")
    public HabitacionResponseDTO ocuparHabitacionSeguro(int id) {
        try {
            return habitacionClient.ocuparHabitacion(id);
        } catch(HttpClientErrorException.NotFound e) {
            return null;
        }
    }

    public HabitacionResponseDTO fallbackHabitacion(int id, Throwable e) {
        throw new RuntimeException("CircuitBreaker MS-HABITACIONES: Servicio externo caído.", e);
    }
}

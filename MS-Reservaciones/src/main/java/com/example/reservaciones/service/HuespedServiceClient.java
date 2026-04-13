package com.example.reservaciones.service;

import com.example.reservaciones.dto.HuespedDTO;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

@Service
public class HuespedServiceClient {

    @Autowired
    RestTemplate restTemplate;

    private final String URL_HUESPEDES = "http://localhost:8081/huespedes/";

    @CircuitBreaker(name = "huespedesService", fallbackMethod = "fallbackHuesped")
    public HuespedDTO obtenerHuespedSeguro(int id) {
        try {
            return restTemplate.getForObject(URL_HUESPEDES + id, HuespedDTO.class);
        } catch(HttpClientErrorException.NotFound e) {
            return null;
        }
    }

    public HuespedDTO fallbackHuesped(int id, Exception e) {
        throw new RuntimeException("CircuitBreaker MS-HUESPEDES: Servicio externo caído.");
    }
}

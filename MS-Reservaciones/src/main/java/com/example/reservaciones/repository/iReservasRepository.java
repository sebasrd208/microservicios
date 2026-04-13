package com.example.reservaciones.repository;

import com.example.reservaciones.entity.Reservaciones;
import org.springframework.data.jpa.repository.JpaRepository;

public interface iReservasRepository extends JpaRepository<Reservaciones, Integer> {
}

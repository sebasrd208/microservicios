package com.example.habitaciones.repository;

import java.util.*;
import com.example.habitaciones.entity.*;
import org.springframework.data.jpa.repository.*;

public interface iHabitacionesRepository extends JpaRepository<Habitaciones, Integer> {

    public List<Habitaciones> findByStatus(EstadoHabitacion estatus);
    public boolean existsByNumHabitacion(int numHabitacion);
}

package com.example.huespedes.repository;

import java.util.*;
import com.example.huespedes.entity.*;
import org.springframework.data.jpa.repository.*;

public interface iHuespedesRepository extends JpaRepository<Huespedes, Integer> {

    public List<Huespedes> findByEstatus(Estado estatus);

    public Optional<Huespedes> findByEmail(String email);
}

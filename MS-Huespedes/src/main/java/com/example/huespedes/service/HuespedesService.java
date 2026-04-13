package com.example.huespedes.service;

import java.util.*;
import org.modelmapper.*;
import java.util.stream.*;
import com.example.huespedes.dto.*;
import com.example.huespedes.entity.*;
import org.springframework.stereotype.*;
import com.example.huespedes.repository.*;
import com.example.huespedes.excepciones.*;
import org.springframework.beans.factory.annotation.*;

@Service
public class HuespedesService {

    @Autowired
    iHuespedesRepository repository;

    @Autowired
    ModelMapper mapper;

    public List<HuespedesResponseDTO> listar(){
        return repository.findAll().stream()
                .map(cliente -> mapper.map(cliente, HuespedesResponseDTO.class))
                .collect(Collectors.toList());
    }

    public List<HuespedesResponseDTO> listarActivos(){
        List<Huespedes> huespedes = repository.findByEstatus(Estado.ACTIVO);

        return huespedes.stream()
                .map(huesped -> mapper.map(huesped, HuespedesResponseDTO.class))
                .collect(Collectors.toList());
    }

    public HuespedesResponseDTO guardar(HuespedesRequestDTO dto) {
        repository.findByEmail(dto.getEmail()).ifPresent(c -> {
            throw new RuntimeException("El email ya existe, intenta con otro.");
        });

        if (dto.getTelefono() == null || !dto.getTelefono().matches("\\d+")) {
            throw new TelefonoNoValidoException("El teléfono solo puede contener números.");
        }

        Huespedes cliente = mapper.map(dto, Huespedes.class);

        return mapper.map(repository.save(cliente), HuespedesResponseDTO.class);
    }

    public HuespedesResponseDTO buscarPorId(int id) {
        Huespedes huesped = repository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Huésped no encontrado con el id " + id));

        return mapper.map(huesped, HuespedesResponseDTO.class);
    }

    public HuespedesResponseDTO editar(int id, HuespedesRequestDTO dto) {
        Huespedes huesped = repository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Huésped no encontrado con el id " + id));

        return mapper.map(repository.save(huesped), HuespedesResponseDTO.class);
    }

    public void eliminar(int id) {
        Huespedes huesped = repository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Cliente no econtrado con el id " + id));

        huesped.setEstatus(Estado.INACTIVO);
        repository.save(huesped);
    }

    public void reactivar(int id) {
        Huespedes huesped = repository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Cliente no econtrado con el id " + id));

        huesped.setEstatus(Estado.ACTIVO);
        repository.save(huesped);
    }
}

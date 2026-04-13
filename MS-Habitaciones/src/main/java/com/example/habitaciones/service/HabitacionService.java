package com.example.habitaciones.service;

import java.util.*;
import org.modelmapper.*;
import com.example.habitaciones.dto.*;
import org.springframework.stereotype.*;
import com.example.habitaciones.entity.*;
import com.example.habitaciones.repository.*;
import com.example.habitaciones.excepciones.*;

@Service
public class HabitacionService {

    private final iHabitacionesRepository repository;
    private final ModelMapper mapper;

    public HabitacionService(iHabitacionesRepository repository, ModelMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    //Listar TODO
    public List<HabitacionResponseDTO> listar(){
        return repository.findAll().stream().map(p ->
                mapper.map(p, HabitacionResponseDTO.class)).toList();
    }

    //Guardar
    public HabitacionResponseDTO guardar(HabitacionRequestDTO dto) {
        if (repository.existsByNumHabitacion(dto.getNumHabitacion())) {
            throw new HabitacionDuplicadaException("El número de habitación ya existe");
        }
        Habitaciones habitacion = mapper.map(dto, Habitaciones.class);
        return mapper.map(repository.save(habitacion), HabitacionResponseDTO.class);
    }

    //Buscar
    public HabitacionResponseDTO buscar(int id) {
        Habitaciones habitacion = repository.findById(id)
                .orElseThrow(() -> new HabitacionNoEncontradaException("Habitación no encontrada con el id " + id));

        return mapper.map(habitacion, HabitacionResponseDTO.class);
    }

    //Editar
    public HabitacionResponseDTO editar(int id, HabitacionRequestDTO dto) {
        Habitaciones habitacion = repository.findById(id)
                .orElseThrow(() -> new HabitacionNoEncontradaException("Habitación no encontrada con el id " + id));

        mapper.map(dto, habitacion);

        return mapper.map(repository.save(habitacion), HabitacionResponseDTO.class);
    }

    //Eliminar
    public void eliminar(int id) {
        Habitaciones habitacion = repository.findById(id)
                .orElseThrow(() -> new HabitacionNoEncontradaException("Habitación no encontrada con el id " + id));

        habitacion.setStatus(EstadoHabitacion.MANTENIMIENTO);

        repository.save(habitacion);
    }

    //Disponibles
    public List<HabitacionResponseDTO> disponibles(){
        return repository.findByStatus(EstadoHabitacion.DISPONIBLE)
                .stream().map(p -> mapper.map(p, HabitacionResponseDTO.class)).toList();
    }

    //Ocupados
    public List<HabitacionResponseDTO> ocupados(){
        return repository.findByStatus(EstadoHabitacion.OCUPADA)
                .stream().map(p -> mapper.map(p, HabitacionResponseDTO.class)).toList();
    }

    public List<HabitacionResponseDTO> mantenimiento(){
        return repository.findByStatus(EstadoHabitacion.MANTENIMIENTO)
                .stream().map(p -> mapper.map(p, HabitacionResponseDTO.class)).toList();
    }

    public HabitacionResponseDTO ocuparHabitacion(int idHabitacion) {

        Habitaciones habitacion = repository.findById(idHabitacion)
                .orElseThrow(() -> new HabitacionNoEncontradaException("Habitación no encontrada"));

        if (habitacion.getStatus() == EstadoHabitacion.OCUPADA) {
            throw new RuntimeException("La habitación ya está ocupada");
        }

        if (habitacion.getStatus() == EstadoHabitacion.MANTENIMIENTO) {
            throw new RuntimeException("La habitación está en mantenimiento");
        }

        habitacion.setStatus(EstadoHabitacion.OCUPADA);

        Habitaciones actualizada = repository.save(habitacion);

        return mapper.map(actualizada, HabitacionResponseDTO.class);
    }

    public HabitacionResponseDTO desocuparHabitacion(int idHabitacion) {

        Habitaciones habitacion = repository.findById(idHabitacion)
                .orElseThrow(() -> new HabitacionNoEncontradaException("Habitación no encontrada"));

        if (habitacion.getStatus() == EstadoHabitacion.DISPONIBLE) {
            throw new RuntimeException("La habitación ya está disponible");
        }

        if (habitacion.getStatus() == EstadoHabitacion.MANTENIMIENTO) {
            throw new RuntimeException("La habitación está en mantenimiento");
        }

        habitacion.setStatus(EstadoHabitacion.DISPONIBLE);

        Habitaciones actualizada = repository.save(habitacion);

        return mapper.map(actualizada, HabitacionResponseDTO.class);
    }

    public HabitacionResponseDTO descontarCapacidad(int id, int cantidad) {
        Habitaciones habitaciones = repository.findById(id)
                .orElseThrow(() -> new HabitacionNoEncontradaException("Habitación no encontrada con el id " + id));

        if(habitaciones.getCapacidad() < cantidad) {
            throw new RuntimeException("Capacidad insuficiente");
        }

        habitaciones.setCapacidad(habitaciones.getCapacidad()- cantidad);

        return mapper.map(repository.save(habitaciones), HabitacionResponseDTO.class);
    }

    public HabitacionResponseDTO reponerCapacidad(int id, int cantidad) {
        Habitaciones habitaciones = repository.findById(id)
                .orElseThrow(() -> new HabitacionNoEncontradaException("Habitación no encontrada con el id " + id));

        if(habitaciones.getCapacidad() < cantidad) {
            throw new RuntimeException("Capacidad insuficiente");
        }

        habitaciones.setCapacidad(habitaciones.getCapacidad() + cantidad);

        return mapper.map(repository.save(habitaciones), HabitacionResponseDTO.class);
    }
}

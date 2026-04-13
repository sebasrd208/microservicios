package com.example.reservaciones.service;

import com.example.reservaciones.entity.*;
import org.modelmapper.*;
import com.example.reservaciones.dto.*;
import org.springframework.stereotype.*;
import com.example.reservaciones.feign.*;
import com.example.reservaciones.exception.*;
import com.example.reservaciones.repository.*;
import org.springframework.beans.factory.annotation.*;

import java.util.ArrayList;
import java.util.List;

@Service
public class ReservasService {

    @Autowired
    iReservasRepository repository;

    @Autowired
    ModelMapper mapper;

    @Autowired
    HabitacionFeignClient habitacionClient;

    @Autowired
    HuespedFeignClient huespedClient;

    @Autowired
    HuespedServiceClient huespedServiceClient;

    @Autowired
    HabitacionServiceClient habitacionServiceClient;

    public List<ReservasResponseDTO> listar(){
        return repository.findAll().stream().map(orden -> mapper.map(orden, ReservasResponseDTO.class)).toList();
    }

    public ReservasResponseDTO crearOrden(ReservasRequestDTO request) {

        if (request.getHabitaciones() == null || request.getHabitaciones().isEmpty()) {
            throw new ReglaNegocioException("La orden debe contener al menos una habitación.");
        }

        HuespedDTO huesped = huespedServiceClient.obtenerHuespedSeguro(request.getIdHuesped());

        if (huesped == null) {
            throw new RecursoNoEncontradoException("El cliente no existe.");
        }

        if (!"ACTIVO".equals(huesped.getEstatus())) {
            throw new ReglaNegocioException("El huésped esta INACTIVO");
        }

        Reservaciones reserva = new Reservaciones();
        reserva.setHuespedId(request.getIdHuesped());

        huespedClient.eliminar(reserva.getHuespedId());

        List<DetalleReserva> detalles = new ArrayList<>();
        double total = 0;

        for (HabitacionesDTO h : request.getHabitaciones()) {

            HabitacionResponseDTO habitacion =
                    habitacionServiceClient.obtenerHabitacionSeguro(h.getIdHabitacion());

            if (habitacion == null) {
                throw new RecursoNoEncontradoException(
                        "Habitación no encontrada con id " + h.getIdHabitacion());
            }

            if (!"DISPONIBLE".equalsIgnoreCase(habitacion.getStatus())) {
                throw new ReglaNegocioException("La habitación no está DISPONIBLE");
            }
        }

        for (HabitacionesDTO h : request.getHabitaciones()) {

            HabitacionResponseDTO habitacionOcupada =
                    habitacionClient.ocuparHabitacion(h.getIdHabitacion());

            DetalleReserva detalle = new DetalleReserva();
            detalle.setIdHabitacion(h.getIdHabitacion());
            detalle.setNoches(h.getNoches());
            detalle.setPrecioUnitario(habitacionOcupada.getPrecio());

            double subtotal = habitacionOcupada.getPrecio() * h.getNoches();
            detalle.setSubtotal(subtotal);
            detalle.setReserva(reserva);

            total += subtotal;
            detalles.add(detalle);
        }

        reserva.setDetalles(detalles);
        reserva.setTotal(total);

        return convertirAResponse(repository.save(reserva));
    }

    private ReservasResponseDTO convertirAResponse(Reservaciones reserva) {
        ReservasResponseDTO dto = mapper.map(reserva, ReservasResponseDTO.class);

        List<DetalleReservaDTO> detalleDTO = reserva.getDetalles()
                .stream().map(detalle -> mapper.map(detalle, DetalleReservaDTO.class)).toList();

        dto.setDetalles(detalleDTO);

        return dto;
    }

    public Reservaciones obtenerReserva(int id) {
        return repository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Orden no encontrada"));
    }

    public ReservasResponseDTO confirmar(int id) {
        Reservaciones reserva = obtenerReserva(id);

        if(reserva.getEstatus() != EstadoReservacion.PENDIENTE) {
            throw new ReglaNegocioException("Solo ordenes PENDIENTES pueden pagarse.");
        }

        reserva.setEstatus(EstadoReservacion.CONFIRMADA);

        return convertirAResponse(repository.save(reserva));
    }

    public ReservasResponseDTO usar(int id) {
        Reservaciones reserva= obtenerReserva(id);

        if(reserva.getEstatus() != EstadoReservacion.CONFIRMADA &&
                reserva.getEstatus() != EstadoReservacion.PENDIENTE) {
            throw new ReglaNegocioException("Solo ordenes CONFIRMADAS o PENDIENTES pueden enviarse");
        }

        reserva.setEstatus(EstadoReservacion.EN_CURSO);

        return convertirAResponse(repository.save(reserva));
    }

    public ReservasResponseDTO cancelar(int id) {
        Reservaciones reserva= obtenerReserva(id);

        if(reserva.getEstatus() != EstadoReservacion.CONFIRMADA &&
        reserva.getEstatus() != EstadoReservacion.PENDIENTE) {
            throw new ReglaNegocioException("Solo ordenes CONFIRMADAS o PENDIENTES pueden enviarse");
        }


        if (reserva.getDetalles() != null) {
            for (DetalleReserva detalle : reserva.getDetalles()) {
                try {
                    habitacionClient.desocuparHabitacion(detalle.getIdHabitacion());
                } catch (Exception e) {
                    throw new ReglaNegocioException("Error al liberar la habitación con id " + detalle.getIdHabitacion());
                }
            }
        }

        huespedClient.reactivar(reserva.getHuespedId());

        reserva.setEstatus(EstadoReservacion.CANCELADA);

        return convertirAResponse(repository.save(reserva));
    }

    public ReservasResponseDTO desocupar(int id) {
        Reservaciones reserva= obtenerReserva(id);

        if(reserva.getEstatus() != EstadoReservacion.EN_CURSO) {
            throw new ReglaNegocioException("Solo ordenes EN_CURSO pueden enviarse");
        }

        if (reserva.getDetalles() != null) {
            for (DetalleReserva detalle : reserva.getDetalles()) {
                try {
                    habitacionClient.desocuparHabitacion(detalle.getIdHabitacion());
                } catch (Exception e) {
                    throw new ReglaNegocioException("Error al liberar la habitación con id " + detalle.getIdHabitacion());
                }
            }
        }

        huespedClient.reactivar(reserva.getHuespedId());

        reserva.setEstatus(EstadoReservacion.PENDIENTE);

        return convertirAResponse(repository.save(reserva));
    }

    public void eliminar(int id) {
        Reservaciones reserva = repository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Orden no encontrada."));

        repository.delete(reserva);
    }
}

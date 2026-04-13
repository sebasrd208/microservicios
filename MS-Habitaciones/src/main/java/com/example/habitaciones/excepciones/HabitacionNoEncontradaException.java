package com.example.habitaciones.excepciones;

public class HabitacionNoEncontradaException extends RuntimeException {
    public HabitacionNoEncontradaException(String message) {
        super(message);
    }
}

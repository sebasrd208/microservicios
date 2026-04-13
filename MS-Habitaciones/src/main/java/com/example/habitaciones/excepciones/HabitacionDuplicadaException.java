package com.example.habitaciones.excepciones;

public class HabitacionDuplicadaException extends RuntimeException {
    public HabitacionDuplicadaException(String message) {
        super(message);
    }
}

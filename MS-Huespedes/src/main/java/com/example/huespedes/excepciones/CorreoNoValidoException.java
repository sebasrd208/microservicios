package com.example.huespedes.excepciones;

public class CorreoNoValidoException extends RuntimeException {
    public CorreoNoValidoException(String message) {
        super(message);
    }
}

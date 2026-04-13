package com.example.huespedes.excepciones;

public class TelefonoNoValidoException extends RuntimeException {
    public TelefonoNoValidoException(String message) {
        super(message);
    }
}

package com.example.decorator.model;

// Concrete Component - Componente base concreto
public class Cafe implements Bebida {
    @Override
    public String getDescripcion() {
        return "Café";
    }

    @Override
    public double getCosto() {
        return 50.0; // pesos o tu moneda
    }
}

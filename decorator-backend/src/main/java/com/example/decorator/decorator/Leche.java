package com.example.decorator.decorator;

import com.example.decorator.model.Bebida;

// Concrete Decorator - Decorator de Leche
public class Leche extends BebidaDecorator {
    public Leche(Bebida bebida) {
        super(bebida);
    }

    @Override
    public String getDescripcion() {
        return super.getDescripcion() + ", Leche";
    }

    @Override
    public double getCosto() {
        return super.getCosto() + 15.0;
    }
}

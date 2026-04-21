package com.example.decorator.decorator;

import com.example.decorator.model.Bebida;

// Concrete Decorator - Decorator de Azúcar
public class Azucar extends BebidaDecorator {
    public Azucar(Bebida bebida) {
        super(bebida);
    }

    @Override
    public String getDescripcion() {
        return super.getDescripcion() + ", Azúcar";
    }

    @Override
    public double getCosto() {
        return super.getCosto() + 5.0;
    }
}

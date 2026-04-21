package com.example.decorator.decorator;

import com.example.decorator.model.Bebida;

// Concrete Decorator - Decorator de Caramelo
public class Caramelo extends BebidaDecorator {
    public Caramelo(Bebida bebida) {
        super(bebida);
    }

    @Override
    public String getDescripcion() {
        return super.getDescripcion() + ", Caramelo";
    }

    @Override
    public double getCosto() {
        return super.getCosto() + 12.0;
    }
}

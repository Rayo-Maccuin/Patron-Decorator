package com.example.decorator.decorator;

import com.example.decorator.model.Bebida;

// Concrete Decorator - Decorator de Chocolate
public class Chocolate extends BebidaDecorator {
    public Chocolate(Bebida bebida) {
        super(bebida);
    }

    @Override
    public String getDescripcion() {
        return super.getDescripcion() + ", Chocolate";
    }

    @Override
    public double getCosto() {
        return super.getCosto() + 20.0;
    }
}

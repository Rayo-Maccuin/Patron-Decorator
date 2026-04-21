package com.example.decorator.controller;

import com.example.decorator.decorator.*;
import com.example.decorator.dto.BebidaRequest;
import com.example.decorator.dto.BebidaResponse;
import com.example.decorator.model.Bebida;
import com.example.decorator.model.Cafe;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class DecoratorController {

    @PostMapping("/bebida")
    public BebidaResponse crearBebida(@RequestBody BebidaRequest request) {
        // Iniciamos con un café base
        Bebida bebida = new Cafe();

        // Aplicamos los decoradores según lo solicitado
        if (request.getAddons() != null) {
            for (String addon : request.getAddons()) {
                bebida = switch (addon.toLowerCase()) {
                    case "leche" -> new Leche(bebida);
                    case "azucar" -> new Azucar(bebida);
                    case "chocolate" -> new Chocolate(bebida);
                    case "caramelo" -> new Caramelo(bebida);
                    default -> bebida;
                };
            }
        }

        return new BebidaResponse(bebida.getDescripcion(), bebida.getCosto());
    }

    @GetMapping("/health")
    public String health() {
        return "Backend running!";
    }
}

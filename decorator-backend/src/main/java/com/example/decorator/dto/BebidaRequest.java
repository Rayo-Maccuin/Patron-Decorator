package com.example.decorator.dto;

import java.util.List;

public class BebidaRequest {
    private List<String> addons;

    public BebidaRequest() {
    }

    public BebidaRequest(List<String> addons) {
        this.addons = addons;
    }

    public List<String> getAddons() {
        return addons;
    }

    public void setAddons(List<String> addons) {
        this.addons = addons;
    }
}

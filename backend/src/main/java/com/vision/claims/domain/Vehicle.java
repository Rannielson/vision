package com.vision.claims.domain;

import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Embeddable
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Vehicle {
    private String plate;
    private String brand;
    private String model;
    private Integer yearModel;
    private String color;
    private String chassis;
    private String renavam;
}

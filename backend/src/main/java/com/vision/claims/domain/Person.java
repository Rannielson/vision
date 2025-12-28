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
public class Person {
    private String name;
    private String document; // CPF/CNPJ
    private String email;
    private String phone;
    private String licenseNumber; // CNH (only for driver)
}

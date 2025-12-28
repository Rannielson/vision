package com.vision.iam.domain;

import jakarta.persistence.AttributeOverride;
import jakarta.persistence.AttributeOverrides;
import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import jakarta.persistence.Embedded;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Embeddable
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Representative {

    @Column(name = "rep_name")
    private String name;

    @Column(name = "rep_cpf")
    private String cpf;

    @Column(name = "rep_rg")
    private String rg;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "cep", column = @Column(name = "rep_cep")),
            @AttributeOverride(name = "logradouro", column = @Column(name = "rep_logradouro")),
            @AttributeOverride(name = "numero", column = @Column(name = "rep_numero")),
            @AttributeOverride(name = "bairro", column = @Column(name = "rep_bairro")),
            @AttributeOverride(name = "cidade", column = @Column(name = "rep_cidade")),
            @AttributeOverride(name = "uf", column = @Column(name = "rep_uf"))
    })
    private Address address;
}

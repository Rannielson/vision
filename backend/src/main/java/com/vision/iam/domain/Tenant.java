package com.vision.iam.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "tenants")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EntityListeners(AuditingEntityListener.class)
public class Tenant {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String name; // Razão Social (Legal Name)

    private String fantasyName; // Nome Fantasia

    @Column(nullable = false, unique = true)
    private String document; // CNPJ

    private String subdomain; // for subdomain.vision.com routing in future

    @Embedded
    private Address address;

    @Embedded
    private Representative representative;

    @Column(columnDefinition = "TEXT")
    private String ataDocumentUrl;

    @Column(columnDefinition = "TEXT")
    private String statuteDocumentUrl;

    @Enumerated(EnumType.STRING)
    private TenantStatus status; // ACTIVE, SUSPENDED, TRIAL

    @CreatedDate
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;

    public enum TenantStatus {
        ACTIVE, SUSPENDED, TRIAL, CANCELLED
    }
}

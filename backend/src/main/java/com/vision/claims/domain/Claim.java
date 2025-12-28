package com.vision.claims.domain;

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
@Table(name = "claims")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EntityListeners(AuditingEntityListener.class)
public class Claim implements com.vision.common.MultiTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private UUID tenantId; // Multi-tenancy isolation

    private String policyId;

    @Enumerated(EnumType.STRING)
    private ClaimType type;

    private LocalDateTime dateOfOccurrence;
    
    @Column(columnDefinition = "TEXT")
    private String description;

    @Embedded
    @AttributeOverrides({
        @AttributeOverride(name = "name", column = @Column(name = "insured_name")),
        @AttributeOverride(name = "document", column = @Column(name = "insured_document")),
        @AttributeOverride(name = "email", column = @Column(name = "insured_email")),
        @AttributeOverride(name = "phone", column = @Column(name = "insured_phone")),
        @AttributeOverride(name = "licenseNumber", column = @Column(name = "insured_license", nullable = true))
    })
    private Person insured;

    @Embedded
    @AttributeOverrides({
        @AttributeOverride(name = "name", column = @Column(name = "driver_name")),
        @AttributeOverride(name = "document", column = @Column(name = "driver_document")),
        @AttributeOverride(name = "email", column = @Column(name = "driver_email")),
        @AttributeOverride(name = "phone", column = @Column(name = "driver_phone")),
        @AttributeOverride(name = "licenseNumber", column = @Column(name = "driver_license"))
    })
    private Person driver;

    @Embedded
    private Vehicle vehicle;

    private boolean policeReportPresent;
    private String policeReportNumber;

    private String status; // OPEN, CLOSED, etc.

    @CreatedDate
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;
}

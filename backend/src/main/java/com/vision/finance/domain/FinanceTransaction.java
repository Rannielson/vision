package com.vision.finance.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "finance_transactions")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EntityListeners(AuditingEntityListener.class)
public class FinanceTransaction implements com.vision.common.MultiTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private UUID tenantId; // Multi-tenancy isolation

    @Enumerated(EnumType.STRING)
    private TransactionType type;

    private String description;
    
    // Positive for Income, Negative for Expense? Or separate flag?
    // Let's use direction explicitly.
    @Enumerated(EnumType.STRING)
    private TransactionDirection direction; // INCOME, EXPENSE

    private BigDecimal amount;

    private LocalDate dueDate;
    private LocalDate paymentDate;
    
    private String status; // PENDING, PAID, OVERDUE, CANCELLED

    // Link to other modules (Loose coupling via ID)
    private UUID relatedClaimId; 

    @CreatedDate
    private LocalDateTime createdAt;
    
    public enum TransactionDirection {
        INCOME, EXPENSE
    }
}

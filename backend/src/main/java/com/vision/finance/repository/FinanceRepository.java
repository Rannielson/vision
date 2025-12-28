package com.vision.finance.repository;

import com.vision.finance.domain.FinanceTransaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface FinanceRepository extends JpaRepository<FinanceTransaction, UUID> {
}

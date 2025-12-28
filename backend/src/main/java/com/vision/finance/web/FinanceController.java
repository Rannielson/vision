package com.vision.finance.web;

import com.vision.finance.domain.FinanceTransaction;
import com.vision.finance.repository.FinanceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/finance")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class FinanceController {

    private final FinanceRepository financeRepository;

    @PostMapping("/transactions")
    public ResponseEntity<FinanceTransaction> createTransaction(@RequestBody FinanceTransaction transaction) {
        if (transaction.getStatus() == null) {
            transaction.setStatus("PENDING");
        }
        return ResponseEntity.ok(financeRepository.save(transaction));
    }

    @GetMapping("/transactions")
    public ResponseEntity<List<FinanceTransaction>> listTransactions() {
        return ResponseEntity.ok(financeRepository.findAll());
    }

    // Simple Summary for Dashboard
    // In a real app, this would use a robust DTO and aggregation query
    @GetMapping("/summary")
    public ResponseEntity<String> getSummary() {
        // Mock response for now until we have data
        return ResponseEntity.ok("{\"balance\": 0.0, \"inflow\": 0.0, \"outflow\": 0.0}");
    }
}

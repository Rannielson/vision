package com.vision.claims.web;

import com.vision.claims.domain.Claim;
import com.vision.claims.repository.ClaimRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/claims")
@RequiredArgsConstructor
@CrossOrigin(origins = "*") // Allow frontend to call
public class ClaimController {

    private final ClaimRepository claimRepository;

    @PostMapping
    public ResponseEntity<Claim> createClaim(@RequestBody Claim claim) {
        claim.setStatus("OPEN");
        return ResponseEntity.ok(claimRepository.save(claim));
    }

    @GetMapping
    public ResponseEntity<List<Claim>> listClaims() {
        return ResponseEntity.ok(claimRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Claim> getClaim(@PathVariable UUID id) {
        return ResponseEntity.of(claimRepository.findById(id));
    }
}

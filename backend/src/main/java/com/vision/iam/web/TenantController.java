package com.vision.iam.web;

import com.vision.iam.domain.Tenant;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/tenants")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class TenantController {

    private final com.vision.iam.service.TenantService tenantService;

    @PostMapping
    public ResponseEntity<Tenant> createTenant(@RequestBody Tenant tenant) {
        return ResponseEntity.ok(tenantService.create(tenant));
    }

    @GetMapping
    public ResponseEntity<List<Tenant>> listTenants() {
        return ResponseEntity.ok(tenantService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Tenant> getTenant(@PathVariable java.util.UUID id) {
        return tenantService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Tenant> updateTenant(@PathVariable java.util.UUID id, @RequestBody Tenant tenant) {
        return ResponseEntity.ok(tenantService.update(id, tenant));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTenant(@PathVariable java.util.UUID id) {
        tenantService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/users")
    public ResponseEntity<List<com.vision.iam.domain.User>> getTenantUsers(@PathVariable java.util.UUID id) {
        return ResponseEntity.ok(tenantService.findUsersByTenantId(id));
    }

    @PostMapping("/{id}/users")
    public ResponseEntity<Void> createTenantUser(@PathVariable java.util.UUID id,
            @RequestBody @jakarta.validation.Valid com.vision.iam.web.RegisterDTO data) {
        tenantService.createUserForTenant(id, data);
        return ResponseEntity.ok().build();
    }
}

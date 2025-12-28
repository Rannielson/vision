package com.vision.iam.service;

import com.vision.iam.domain.Tenant;
import com.vision.iam.repository.TenantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class TenantService {

    @Autowired
    private TenantRepository tenantRepository;

    @Autowired
    private com.vision.settings.service.EventTypeService eventTypeService;

    public List<Tenant> findAll() {
        return tenantRepository.findAll();
    }

    public Optional<Tenant> findById(UUID id) {
        return tenantRepository.findById(id);
    }

    @Transactional
    public Tenant create(Tenant tenant) {
        if (tenantRepository.findByDocument(tenant.getDocument()).isPresent()) {
            throw new IllegalArgumentException("Tenant with this document already exists");
        }
        tenant.setStatus(Tenant.TenantStatus.ACTIVE);
        Tenant savedTenant = tenantRepository.save(tenant);

        // Seed default event types
        eventTypeService.createDefaultEventTypes(savedTenant.getId());

        return savedTenant;
    }

    @Transactional
    public Tenant update(UUID id, Tenant updatedTenant) {
        return tenantRepository.findById(id)
                .map(tenant -> {
                    tenant.setName(updatedTenant.getName());
                    tenant.setFantasyName(updatedTenant.getFantasyName());
                    tenant.setDocument(updatedTenant.getDocument());
                    tenant.setSubdomain(updatedTenant.getSubdomain());
                    tenant.setAddress(updatedTenant.getAddress());
                    tenant.setRepresentative(updatedTenant.getRepresentative());
                    tenant.setAtaDocumentUrl(updatedTenant.getAtaDocumentUrl());
                    tenant.setStatuteDocumentUrl(updatedTenant.getStatuteDocumentUrl());
                    return tenantRepository.save(tenant);
                })
                .orElseThrow(() -> new IllegalArgumentException("Tenant not found"));
    }

    @Autowired
    private com.vision.iam.repository.UserRepository userRepository;

    @Transactional
    public void delete(UUID id) {
        tenantRepository.deleteById(id);
    }

    public List<com.vision.iam.domain.User> findUsersByTenantId(UUID tenantId) {
        return userRepository.findByTenantId(tenantId);
    }

    @Transactional
    public void createUserForTenant(UUID tenantId, com.vision.iam.web.RegisterDTO data) {
        if (userRepository.findByEmail(data.email()).isPresent()) {
            throw new IllegalArgumentException("User already exists");
        }

        String encryptedPassword = new org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder()
                .encode(data.password());

        com.vision.iam.domain.User newUser = com.vision.iam.domain.User.builder()
                .email(data.email())
                .name(data.name())
                .password(encryptedPassword)
                .role(data.role())
                .tenantId(tenantId)
                .active(true)
                .build();

        userRepository.save(newUser);
    }
}

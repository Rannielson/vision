package com.vision.settings.repository;

import com.vision.settings.domain.EventType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface EventTypeRepository extends JpaRepository<EventType, UUID> {
    List<EventType> findByTenantId(UUID tenantId);
}

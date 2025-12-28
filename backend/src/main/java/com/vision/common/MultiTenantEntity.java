package com.vision.common;

/**
 * Marker interface for Multi-tenant entities.
 */
public interface MultiTenantEntity {
    java.util.UUID getTenantId();
    void setTenantId(java.util.UUID tenantId);
}

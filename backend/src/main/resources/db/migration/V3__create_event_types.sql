CREATE TABLE event_types (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    sla_days INTEGER NOT NULL,
    tenant_id UUID NOT NULL,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE TABLE event_type_checklist_items (
    id UUID PRIMARY KEY,
    label VARCHAR(255) NOT NULL,
    type VARCHAR(20) NOT NULL,
    required BOOLEAN NOT NULL,
    order_index INTEGER NOT NULL,
    event_type_id UUID NOT NULL,
    CONSTRAINT fk_checklist_event_type FOREIGN KEY (event_type_id) REFERENCES event_types(id) ON DELETE CASCADE
);

CREATE INDEX idx_event_types_tenant_id ON event_types(tenant_id);

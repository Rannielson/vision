-- V1: Create Users and Tenants
CREATE TABLE IF NOT EXISTS tenants (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    document VARCHAR(20) NOT NULL UNIQUE,
    subdomain VARCHAR(100) UNIQUE,
    status VARCHAR(20) NOT NULL,
    created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    cpf VARCHAR(14) UNIQUE,
    rg VARCHAR(20),
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    cep VARCHAR(9),
    logradouro VARCHAR(255),
    numero VARCHAR(20),
    bairro VARCHAR(100),
    cidade VARCHAR(100),
    uf CHAR(2),
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    role VARCHAR(50) NOT NULL,
    tenant_id UUID,
    created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    CONSTRAINT fk_users_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id)
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_cpf ON users(cpf);

-- V2: Alter Tenants
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS fantasy_name VARCHAR(255);
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS cep VARCHAR(20);
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS logradouro VARCHAR(255);
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS numero VARCHAR(20);
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS bairro VARCHAR(255);
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS cidade VARCHAR(255);
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS uf VARCHAR(2);
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS rep_name VARCHAR(255);
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS rep_cpf VARCHAR(14);
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS rep_rg VARCHAR(20);
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS rep_cep VARCHAR(20);
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS rep_logradouro VARCHAR(255);
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS rep_numero VARCHAR(20);
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS rep_bairro VARCHAR(255);
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS rep_cidade VARCHAR(255);
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS rep_uf VARCHAR(2);
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS ata_document_url TEXT;
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS statute_document_url TEXT;

-- V3: Create Event Types
CREATE TABLE IF NOT EXISTS event_types (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    sla_days INTEGER NOT NULL,
    tenant_id UUID NOT NULL,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE TABLE IF NOT EXISTS event_type_checklist_items (
    id UUID PRIMARY KEY,
    label VARCHAR(255) NOT NULL,
    type VARCHAR(20) NOT NULL,
    required BOOLEAN NOT NULL,
    order_index INTEGER NOT NULL,
    event_type_id UUID NOT NULL,
    CONSTRAINT fk_checklist_event_type FOREIGN KEY (event_type_id) REFERENCES event_types(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_event_types_tenant_id ON event_types(tenant_id);

-- SEED: Create Default Tenant and Admin User
INSERT INTO tenants (id, name, document, status, created_at, updated_at)
VALUES (gen_random_uuid(), 'Vision Proteção', '00000000000000', 'ACTIVE', NOW(), NOW())
ON CONFLICT (document) DO NOTHING;

INSERT INTO users (id, name, email, password, role, is_active, tenant_id, created_at, updated_at)
VALUES (
    gen_random_uuid(),
    'Super Admin',
    'admin@vision.com',
    '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG',
    'SUPER_ADMIN',
    true,
    (SELECT id FROM tenants WHERE document = '00000000000000'),
    NOW(),
    NOW()
)
ON CONFLICT (email) DO NOTHING;

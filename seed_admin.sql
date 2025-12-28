-- Create default tenant
INSERT INTO tenants (id, name, document, status, created_at, updated_at)
VALUES (gen_random_uuid(), 'Vision Proteção', '00000000000000', 'ACTIVE', NOW(), NOW())
ON CONFLICT (document) DO NOTHING;

-- Create super admin user (password: password)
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

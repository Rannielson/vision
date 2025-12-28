package com.vision.iam.domain;

public enum UserRole {
    SUPER_ADMIN("super_admin"), 
    ADMIN("admin"),
    ANALISTA("analista"),
    REGULADOR("regulador"),
    ATENDENTE("atendente"),
    FINANCEIRO("financeiro");
    
    private String role;
    
    UserRole(String role) {
        this.role = role;
    }
    
    public String getRole() {
        return role;
    }
}

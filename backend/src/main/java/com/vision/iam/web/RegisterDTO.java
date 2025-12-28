package com.vision.iam.web;

import com.vision.iam.domain.UserRole;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record RegisterDTO(
        @NotBlank String name,
        @NotBlank @Email String email,
        @NotBlank String password,
        UserRole role,
        java.util.UUID tenantId) {
}

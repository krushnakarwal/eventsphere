package com.eventsphere.backend.dto;

import com.eventsphere.backend.entity.User;
import java.time.LocalDateTime;

public record UserResponse(
        Long id,
        String fullName,
        String email,
        String role,
        boolean active,
        LocalDateTime createdAt) {

    public static UserResponse from(User u) {
        return new UserResponse(u.getId(), u.getFullName(), u.getEmail(),
                u.getRole().getName(), u.isActive(), u.getCreatedAt());
    }
}

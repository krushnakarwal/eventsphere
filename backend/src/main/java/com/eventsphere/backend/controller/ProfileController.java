package com.eventsphere.backend.controller;

import com.eventsphere.backend.dto.UserResponse;
import com.eventsphere.backend.repository.UserRepository;
import java.security.Principal;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
public class ProfileController {
    private final UserRepository users;

    @GetMapping("/api/profile")
    public UserResponse profile(Principal principal) {
        return UserResponse.from(users.findByEmail(principal.getName()).orElseThrow());
    }
}

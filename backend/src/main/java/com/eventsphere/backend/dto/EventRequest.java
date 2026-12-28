package com.eventsphere.backend.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

public record EventRequest(
        @NotNull Long categoryId,
        @NotBlank @Size(max = 180) String title,
        String description,
        @Size(max = 500) String imageUrl,
        @NotBlank @Size(max = 200) String venue,
        @NotNull @Future LocalDate eventDate,
        @NotNull LocalTime startTime,
        @NotNull LocalTime endTime,
        @NotNull @Future LocalDateTime bookingDeadline,
        @NotNull @DecimalMin("0.0") BigDecimal ticketPrice,
        @NotNull @Positive Integer totalCapacity) {
}

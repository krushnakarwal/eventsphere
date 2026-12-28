package com.eventsphere.backend.dto;

import com.eventsphere.backend.entity.Booking;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record BookingResponse(
        Long id,
        String bookingCode,
        Long eventId,
        String eventTitle,
        LocalDate eventDate,
        String venue,
        int quantity,
        BigDecimal unitPrice,
        BigDecimal totalAmount,
        String status,
        LocalDateTime createdAt,
        LocalDateTime cancelledAt) {

    public static BookingResponse from(Booking b) {
        return new BookingResponse(b.getId(), b.getBookingCode(), b.getEvent().getId(),
                b.getEvent().getTitle(), b.getEvent().getEventDate(), b.getEvent().getVenue(),
                b.getQuantity(), b.getUnitPrice(), b.getTotalAmount(), b.getStatus(),
                b.getCreatedAt(), b.getCancelledAt());
    }
}

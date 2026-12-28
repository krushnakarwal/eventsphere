package com.eventsphere.backend.dto;

import com.eventsphere.backend.entity.Event;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

public record EventResponse(
        Long id,
        String category,
        String title,
        String description,
        String imageUrl,
        String venue,
        LocalDate eventDate,
        LocalTime startTime,
        LocalTime endTime,
        LocalDateTime bookingDeadline,
        BigDecimal ticketPrice,
        int totalCapacity,
        int availableTickets) {

    public static EventResponse from(Event e) {
        return new EventResponse(e.getId(), e.getCategory().getName(), e.getTitle(),
                e.getDescription(), e.getImageUrl(), e.getVenue(), e.getEventDate(),
                e.getStartTime(), e.getEndTime(), e.getBookingDeadline(),
                e.getTicketPrice(), e.getTotalCapacity(), e.getAvailableTickets());
    }
}
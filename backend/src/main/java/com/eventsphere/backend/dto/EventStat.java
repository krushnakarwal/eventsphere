package com.eventsphere.backend.dto;

public record EventStat(
        Long eventId,
        String title,
        long confirmedBookings,
        long ticketsSold) {
}

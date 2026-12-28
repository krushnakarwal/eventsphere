package com.eventsphere.backend.dto;

import java.util.List;

public record DashboardResponse(
        long totalUsers,
        long totalEvents,
        long totalBookings,
        long confirmedBookings,
        long cancelledBookings,
        List<EventResponse> upcomingEvents,
        List<EventStat> eventStats) {
}

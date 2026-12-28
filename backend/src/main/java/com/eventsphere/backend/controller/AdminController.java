package com.eventsphere.backend.controller;

import com.eventsphere.backend.dto.BookingResponse;
import com.eventsphere.backend.dto.DashboardResponse;
import com.eventsphere.backend.dto.EventResponse;
import com.eventsphere.backend.dto.UserResponse;
import com.eventsphere.backend.repository.BookingRepository;
import com.eventsphere.backend.repository.EventRepository;
import com.eventsphere.backend.repository.UserRepository;
import java.time.LocalDate;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {
    private final UserRepository users;
    private final EventRepository events;
    private final BookingRepository bookings;

    public record AdminBooking(String userName, String userEmail, BookingResponse booking) {
    }

    @GetMapping("/dashboard")
    public DashboardResponse dashboard() {
        var upcoming = events.search(LocalDate.now(), null, null, null)
                .stream().map(EventResponse::from).toList();
        return new DashboardResponse(
                users.count(),
                events.count(),
                bookings.count(),
                bookings.countByStatus("CONFIRMED"),
                bookings.countByStatus("CANCELLED"),
                upcoming,
                bookings.eventStats());
    }

    @GetMapping("/users")
    public List<UserResponse> allUsers() {
        return users.findAll().stream().map(UserResponse::from).toList();
    }

    @GetMapping("/bookings")
    public List<AdminBooking> allBookings() {
        return bookings.findAll().stream()
                .map(b -> new AdminBooking(b.getUser().getFullName(),
                        b.getUser().getEmail(), BookingResponse.from(b)))
                .toList();
    }
    public record AdminEvent(boolean active, EventResponse event) {
    }

    @GetMapping("/events")
    public List<AdminEvent> allEvents() {
        return events.findAll().stream()
                .map(e -> new AdminEvent(e.isActive(), EventResponse.from(e)))
                .toList();
    }
}
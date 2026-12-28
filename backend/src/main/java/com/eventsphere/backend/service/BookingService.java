package com.eventsphere.backend.service;

import com.eventsphere.backend.dto.BookingRequest;
import com.eventsphere.backend.dto.BookingResponse;
import com.eventsphere.backend.entity.Booking;
import com.eventsphere.backend.entity.Event;
import com.eventsphere.backend.repository.BookingRepository;
import com.eventsphere.backend.repository.EventRepository;
import com.eventsphere.backend.repository.UserRepository;
import jakarta.persistence.EntityManager;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
@Transactional
public class BookingService {
    private final BookingRepository bookings;
    private final EventRepository events;
    private final UserRepository users;
    private final EntityManager entityManager;

    public BookingResponse book(BookingRequest req, String email) {
        int reserved = events.reserveSeats(req.eventId(), req.quantity(), LocalDateTime.now());
        if (reserved == 0) {
            throw badRequest("Booking closed or not enough tickets");
        }
        Event event = events.findById(req.eventId()).orElseThrow();

        Booking booking = new Booking();
        booking.setBookingCode("EVS-" + UUID.randomUUID().toString()
                .substring(0, 13).toUpperCase());
        booking.setUser(users.findByEmail(email).orElseThrow());
        booking.setEvent(event);
        booking.setQuantity(req.quantity());
        booking.setUnitPrice(event.getTicketPrice());
        booking.setTotalAmount(event.getTicketPrice()
                .multiply(BigDecimal.valueOf(req.quantity())));
        bookings.saveAndFlush(booking);
        entityManager.refresh(booking);
        return BookingResponse.from(booking);
    }

    public List<BookingResponse> myBookings(String email) {
        return bookings.findByUserEmailOrderByCreatedAtDesc(email)
                .stream().map(BookingResponse::from).toList();
    }

    public BookingResponse details(Long id, String email) {
        return BookingResponse.from(find(id, email));
    }

    public BookingResponse cancel(Long id, String email) {
        Booking booking = find(id, email);
        Event event = booking.getEvent();
        Long eventId = event.getId();
        int quantity = booking.getQuantity();

        if (!event.getEventDate().atTime(event.getStartTime()).isAfter(LocalDateTime.now())) {
            throw badRequest("Event already started, cannot cancel");
        }
        if (bookings.markCancelled(id, LocalDateTime.now()) == 0) {
            throw badRequest("Booking already cancelled");
        }
        events.releaseSeats(eventId, quantity);
        return BookingResponse.from(find(id, email));
    }

    private Booking find(Long id, String email) {
        return bookings.findByIdAndUserEmail(id, email).orElseThrow(
                () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found"));
    }

    private ResponseStatusException badRequest(String message) {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
    }
}

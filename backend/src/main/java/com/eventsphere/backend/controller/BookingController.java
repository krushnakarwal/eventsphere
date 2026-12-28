package com.eventsphere.backend.controller;

import com.eventsphere.backend.dto.BookingRequest;
import com.eventsphere.backend.dto.BookingResponse;
import com.eventsphere.backend.service.BookingService;
import jakarta.validation.Valid;
import java.security.Principal;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {
    private final BookingService bookingService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public BookingResponse book(@Valid @RequestBody BookingRequest req, Principal principal) {
        return bookingService.book(req, principal.getName());
    }

    @GetMapping
    public List<BookingResponse> myBookings(Principal principal) {
        return bookingService.myBookings(principal.getName());
    }

    @GetMapping("/{id}")
    public BookingResponse details(@PathVariable("id") Long id, Principal principal) {
        return bookingService.details(id, principal.getName());
    }

    @PutMapping("/{id}/cancel")
    public BookingResponse cancel(@PathVariable("id") Long id, Principal principal) {
        return bookingService.cancel(id, principal.getName());
    }
}

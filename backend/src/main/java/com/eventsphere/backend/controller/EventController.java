package com.eventsphere.backend.controller;

import com.eventsphere.backend.dto.EventRequest;
import com.eventsphere.backend.dto.EventResponse;
import com.eventsphere.backend.service.EventService;
import jakarta.validation.Valid;
import java.security.Principal;
import java.time.LocalDate;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
public class EventController {
    private final EventService eventService;

    @GetMapping("/api/events")
    public List<EventResponse> search(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return eventService.search(keyword, categoryId, date);
    }

    @GetMapping("/api/events/{id}")
    public EventResponse details(@PathVariable("id") Long id) {
        return eventService.details(id);
    }

    @PostMapping("/api/admin/events")
    @ResponseStatus(HttpStatus.CREATED)
    public EventResponse create(@Valid @RequestBody EventRequest req, Principal principal) {
        return eventService.create(req, principal.getName());
    }

    @PutMapping("/api/admin/events/{id}")
    public EventResponse update(@PathVariable("id") Long id,
                                @Valid @RequestBody EventRequest req) {
        return eventService.update(id, req);
    }

    @DeleteMapping("/api/admin/events/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deactivate(@PathVariable("id") Long id) {
        eventService.deactivate(id);
    }
}

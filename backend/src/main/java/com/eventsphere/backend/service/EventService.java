package com.eventsphere.backend.service;

import com.eventsphere.backend.dto.EventRequest;
import com.eventsphere.backend.dto.EventResponse;
import com.eventsphere.backend.entity.Event;
import com.eventsphere.backend.repository.CategoryRepository;
import com.eventsphere.backend.repository.EventRepository;
import com.eventsphere.backend.repository.UserRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;
import java.time.LocalDate;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
@Transactional
public class EventService {
    private final EventRepository events;
    private final CategoryRepository categories;
    private final UserRepository users;
    private final EntityManager entityManager;

    public EventResponse create(EventRequest req, String adminEmail) {
        Event event = new Event();
        event.setCreatedBy(users.findByEmail(adminEmail).orElseThrow());
        apply(event, req);
        event.setAvailableTickets(req.totalCapacity());
        return EventResponse.from(events.save(event));
    }

    public EventResponse update(Long id, EventRequest req) {
        Event event = find(id);
        entityManager.refresh(event, LockModeType.PESSIMISTIC_WRITE);
        int sold = event.getTotalCapacity() - event.getAvailableTickets();
        if (req.totalCapacity() < sold) {
            throw badRequest("Capacity cannot be less than tickets already sold: " + sold);
        }
        apply(event, req);
        event.setAvailableTickets(req.totalCapacity() - sold);
        return EventResponse.from(event);
    }

    public void deactivate(Long id) {
        find(id).setActive(false);
    }

    public List<EventResponse> search(String keyword, Long categoryId, LocalDate date) {
        return events.search(LocalDate.now(), keyword, categoryId, date)
                .stream().map(EventResponse::from).toList();
    }

    public EventResponse details(Long id) {
        Event event = find(id);
        if (!event.isActive() || event.isArchived()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Event not found");
        }
        return EventResponse.from(event);
    }

    private void apply(Event event, EventRequest req) {
        if (!req.endTime().isAfter(req.startTime())) {
            throw badRequest("End time must be after start time");
        }
        if (req.bookingDeadline().isAfter(req.eventDate().atTime(req.startTime()))) {
            throw badRequest("Booking deadline must be before the event starts");
        }
        event.setCategory(categories.findById(req.categoryId())
                .orElseThrow(() -> badRequest("Invalid category")));
        event.setTitle(req.title());
        event.setDescription(req.description());
        event.setImageUrl(req.imageUrl());
        event.setVenue(req.venue());
        event.setEventDate(req.eventDate());
        event.setStartTime(req.startTime());
        event.setEndTime(req.endTime());
        event.setBookingDeadline(req.bookingDeadline());
        event.setTicketPrice(req.ticketPrice());
        event.setTotalCapacity(req.totalCapacity());
    }

    private Event find(Long id) {
        return events.findById(id).orElseThrow(
                () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Event not found"));
    }

    private ResponseStatusException badRequest(String message) {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
    }
}
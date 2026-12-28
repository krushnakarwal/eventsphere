package com.eventsphere.backend.repository;

import com.eventsphere.backend.entity.Event;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface EventRepository extends JpaRepository<Event, Long> {

    @Query("""
            select e from Event e
            where e.active = true and e.archived = false
              and e.eventDate >= :today
              and (:keyword is null
                   or lower(e.title) like lower(concat('%', :keyword, '%'))
                   or lower(e.venue) like lower(concat('%', :keyword, '%')))
              and (:categoryId is null or e.category.id = :categoryId)
              and (:date is null or e.eventDate = :date)
            order by e.eventDate
            """)
    List<Event> search(@Param("today") LocalDate today,
                       @Param("keyword") String keyword,
                       @Param("categoryId") Long categoryId,
                       @Param("date") LocalDate date);

    @Modifying(flushAutomatically = true, clearAutomatically = true)
    @Query("""
            update Event e
            set e.availableTickets = e.availableTickets - :qty
            where e.id = :id and e.active = true and e.archived = false
              and e.bookingDeadline > :now
              and e.availableTickets >= :qty
            """)
    int reserveSeats(@Param("id") Long id, @Param("qty") int qty,
                     @Param("now") LocalDateTime now);

    @Modifying(flushAutomatically = true, clearAutomatically = true)
    @Query("""
            update Event e
            set e.availableTickets = e.availableTickets + :qty
            where e.id = :id
            """)
    int releaseSeats(@Param("id") Long id, @Param("qty") int qty);
}
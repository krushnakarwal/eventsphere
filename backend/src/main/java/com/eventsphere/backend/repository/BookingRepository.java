package com.eventsphere.backend.repository;

import com.eventsphere.backend.dto.EventStat;
import com.eventsphere.backend.entity.Booking;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUserEmailOrderByCreatedAtDesc(String email);

    Optional<Booking> findByIdAndUserEmail(Long id, String email);

    @Modifying(flushAutomatically = true, clearAutomatically = true)
    @Query("""
            update Booking b
            set b.status = 'CANCELLED', b.cancelledAt = :now
            where b.id = :id and b.status = 'CONFIRMED'
            """)
    int markCancelled(@Param("id") Long id, @Param("now") LocalDateTime now);

    long countByStatus(String status);

    @Query("""
            select new com.eventsphere.backend.dto.EventStat(
                b.event.id, b.event.title, count(b), sum(b.quantity))
            from Booking b
            where b.status = 'CONFIRMED'
            group by b.event.id, b.event.title
            """)
    List<EventStat> eventStats();
}
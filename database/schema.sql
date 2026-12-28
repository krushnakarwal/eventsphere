CREATE DATABASE IF NOT EXISTS eventsphere_ai
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE eventsphere_ai;

-- 1. Roles
CREATE TABLE roles (
                       id BIGINT PRIMARY KEY AUTO_INCREMENT,
                       name VARCHAR(30) NOT NULL UNIQUE -- ROLE_USER, ROLE_ADMIN
);

-- 2. Users
CREATE TABLE users (
                       id BIGINT PRIMARY KEY AUTO_INCREMENT,
                       role_id BIGINT NOT NULL,
                       full_name VARCHAR(120) NOT NULL,
                       email VARCHAR(160) NOT NULL UNIQUE,
                       password_hash VARCHAR(255) NOT NULL,
                       is_active BOOLEAN NOT NULL DEFAULT TRUE,
                       created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                       updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                       CONSTRAINT fk_users_role FOREIGN KEY (role_id) REFERENCES roles(id)
);

-- 3. Categories
CREATE TABLE categories (
                            id BIGINT PRIMARY KEY AUTO_INCREMENT,
                            name VARCHAR(80) NOT NULL UNIQUE,
                            description VARCHAR(255)
);

-- 4. Events
CREATE TABLE events (
                        id BIGINT PRIMARY KEY AUTO_INCREMENT,
                        category_id BIGINT NOT NULL,
                        created_by BIGINT NOT NULL,
                        title VARCHAR(180) NOT NULL,
                        description TEXT,
                        image_url VARCHAR(500),
                        venue VARCHAR(200) NOT NULL,
                        event_date DATE NOT NULL,
                        start_time TIME NOT NULL,
                        end_time TIME NOT NULL,
                        booking_deadline DATETIME NOT NULL,
                        ticket_price DECIMAL(10, 2) NOT NULL,
                        total_capacity INT NOT NULL,
                        available_tickets INT NOT NULL,
                        is_featured BOOLEAN NOT NULL DEFAULT FALSE,
                        is_active BOOLEAN NOT NULL DEFAULT TRUE,
                        is_archived BOOLEAN NOT NULL DEFAULT FALSE,
                        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                        CONSTRAINT fk_events_category FOREIGN KEY (category_id) REFERENCES categories(id),
                        CONSTRAINT fk_events_creator FOREIGN KEY (created_by) REFERENCES users(id),
                        CONSTRAINT chk_events_capacity CHECK (total_capacity >= 0),
                        CONSTRAINT chk_events_available CHECK (available_tickets >= 0 AND available_tickets <= total_capacity)
);

-- 5. Bookings
CREATE TABLE bookings (
                          id BIGINT PRIMARY KEY AUTO_INCREMENT,
                          booking_code VARCHAR(40) NOT NULL UNIQUE,
                          idempotency_key VARCHAR(100) UNIQUE,
                          user_id BIGINT NOT NULL,
                          event_id BIGINT NOT NULL,
                          quantity INT NOT NULL,
                          unit_price DECIMAL(10, 2) NOT NULL,
                          total_amount DECIMAL(10, 2) NOT NULL,
                          status VARCHAR(20) NOT NULL DEFAULT 'CONFIRMED', -- CONFIRMED, CANCELLED, CHECKED_IN
                          cancelled_at TIMESTAMP NULL,
                          created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                          CONSTRAINT fk_bookings_user FOREIGN KEY (user_id) REFERENCES users(id),
                          CONSTRAINT fk_bookings_event FOREIGN KEY (event_id) REFERENCES events(id),
                          CONSTRAINT chk_bookings_qty CHECK (quantity > 0)
);

-- 6. Booking Tickets (Individual seat/ticket lines)
CREATE TABLE booking_tickets (
                                 id BIGINT PRIMARY KEY AUTO_INCREMENT,
                                 booking_id BIGINT NOT NULL,
                                 ticket_number VARCHAR(50) NOT NULL UNIQUE,
                                 seat_label VARCHAR(30),
                                 status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE', -- ACTIVE, CANCELLED, USED
                                 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                                 CONSTRAINT fk_bt_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
);

-- 7. QR Tickets (1-to-1 with booking_tickets, single-use gate token)
CREATE TABLE qr_tickets (
                            id BIGINT PRIMARY KEY AUTO_INCREMENT,
                            booking_ticket_id BIGINT NOT NULL UNIQUE,
                            qr_token VARCHAR(255) NOT NULL UNIQUE,
                            is_used BOOLEAN NOT NULL DEFAULT FALSE,
                            used_at TIMESTAMP NULL,
                            expires_at TIMESTAMP NULL,
                            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                            CONSTRAINT fk_qr_ticket FOREIGN KEY (booking_ticket_id) REFERENCES booking_tickets(id) ON DELETE CASCADE
);

-- 8. Payments
CREATE TABLE payments (
                          id BIGINT PRIMARY KEY AUTO_INCREMENT,
                          booking_id BIGINT NOT NULL UNIQUE,
                          transaction_ref VARCHAR(100) NOT NULL UNIQUE,
                          provider VARCHAR(40) NOT NULL DEFAULT 'SIMULATED',
                          amount DECIMAL(10, 2) NOT NULL,
                          status VARCHAR(20) NOT NULL DEFAULT 'PAID', -- PAID, REFUNDED, FAILED
                          paid_at TIMESTAMP NULL,
                          refunded_at TIMESTAMP NULL,
                          created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                          CONSTRAINT fk_payments_booking FOREIGN KEY (booking_id) REFERENCES bookings(id)
);

-- 9. Check-Ins (Audit log for single-use QR entry)
CREATE TABLE check_ins (
                           id BIGINT PRIMARY KEY AUTO_INCREMENT,
                           qr_ticket_id BIGINT NOT NULL,
                           checked_in_by BIGINT NOT NULL, -- Admin user id
                           result VARCHAR(25) NOT NULL, -- APPROVED, ALREADY_CHECKED_IN, REJECTED
                           notes VARCHAR(255),
                           checked_in_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                           CONSTRAINT fk_checkin_qr FOREIGN KEY (qr_ticket_id) REFERENCES qr_tickets(id),
                           CONSTRAINT fk_checkin_admin FOREIGN KEY (checked_in_by) REFERENCES users(id)
);

-- 10. Reviews
CREATE TABLE reviews (
                         id BIGINT PRIMARY KEY AUTO_INCREMENT,
                         user_id BIGINT NOT NULL,
                         event_id BIGINT NOT NULL,
                         rating INT NOT NULL,
                         comment TEXT,
                         sentiment VARCHAR(20), -- POSITIVE, NEUTRAL, NEGATIVE (AI)
                         created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                         CONSTRAINT fk_reviews_user FOREIGN KEY (user_id) REFERENCES users(id),
                         CONSTRAINT fk_reviews_event FOREIGN KEY (event_id) REFERENCES events(id),
                         CONSTRAINT uq_user_event_review UNIQUE (user_id, event_id),
                         CONSTRAINT chk_rating CHECK (rating BETWEEN 1 AND 5)
);

-- 11. Wishlists
CREATE TABLE wishlists (
                           id BIGINT PRIMARY KEY AUTO_INCREMENT,
                           user_id BIGINT NOT NULL,
                           event_id BIGINT NOT NULL,
                           created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                           CONSTRAINT fk_wish_user FOREIGN KEY (user_id) REFERENCES users(id),
                           CONSTRAINT fk_wish_event FOREIGN KEY (event_id) REFERENCES events(id),
                           CONSTRAINT uq_user_event_wishlist UNIQUE (user_id, event_id)
);

-- 12. Notifications
CREATE TABLE notifications (
                               id BIGINT PRIMARY KEY AUTO_INCREMENT,
                               user_id BIGINT NOT NULL,
                               title VARCHAR(140) NOT NULL,
                               message VARCHAR(500) NOT NULL,
                               is_read BOOLEAN NOT NULL DEFAULT FALSE,
                               created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                               CONSTRAINT fk_notif_user FOREIGN KEY (user_id) REFERENCES users(id)
);

-- 13. User Interests (For AI Smart Recommendations)
CREATE TABLE user_interests (
                                id BIGINT PRIMARY KEY AUTO_INCREMENT,
                                user_id BIGINT NOT NULL,
                                category_id BIGINT NOT NULL,
                                weight INT NOT NULL DEFAULT 1,
                                CONSTRAINT fk_ui_user FOREIGN KEY (user_id) REFERENCES users(id),
                                CONSTRAINT fk_ui_category FOREIGN KEY (category_id) REFERENCES categories(id),
                                CONSTRAINT uq_user_category_interest UNIQUE (user_id, category_id)
);

-- Indexes for fast lookups & revenue/analytics queries
CREATE INDEX idx_events_active_date ON events (is_archived, is_active, event_date);
CREATE INDEX idx_bookings_user_status ON bookings (user_id, status);
CREATE INDEX idx_bookings_event_status ON bookings (event_id, status);
CREATE INDEX idx_payments_status ON payments (status);

-- Seed Roles & Categories
INSERT INTO roles (name) VALUES ('ROLE_USER'), ('ROLE_ADMIN');

INSERT INTO categories (name, description) VALUES
                                               ('Technical', 'Hackathons, coding summits, and developer workshops'),
                                               ('Music', 'Live concerts, indie gigs, and music festivals'),
                                               ('Sports', 'Tournaments, marathons, and esports'),
                                               ('Cultural', 'Exhibitions, theater, and campus fests');

ALTER TABLE payments ALTER COLUMN status SET DEFAULT 'PENDING';

ALTER TABLE check_ins MODIFY qr_ticket_id BIGINT NULL;

ALTER TABLE bookings
DROP INDEX idempotency_key,
  ADD CONSTRAINT uq_booking_idem UNIQUE (user_id, idempotency_key),
  ADD CONSTRAINT chk_booking_status CHECK (status IN ('CONFIRMED','CANCELLED'));

ALTER TABLE booking_tickets
    ADD CONSTRAINT chk_ticket_status CHECK (status IN ('ACTIVE','CANCELLED','USED'));

ALTER TABLE payments
    ADD CONSTRAINT chk_payment_status CHECK (status IN ('PENDING','PAID','REFUNDED','FAILED'));

ALTER TABLE check_ins
    ADD CONSTRAINT chk_checkin_result CHECK (result IN ('APPROVED','ALREADY_CHECKED_IN','REJECTED'));

ALTER TABLE events
    ADD CONSTRAINT chk_events_price CHECK (ticket_price >= 0);
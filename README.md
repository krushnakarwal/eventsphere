# EventSphere - Event Booking & Management System

A full stack web application to browse, book and manage events.

## Tech Stack
- Frontend: React (Vite), Axios, React Router
- Backend: Java 21, Spring Boot 4.2, Spring Security (JWT), Spring Data JPA
- Database: MySQL 8
- API docs: Swagger UI

## Features
**User:** register, login, search and filter events, book tickets, view and cancel bookings, profile.

**Admin:** dashboard, manage events and categories, view users and bookings.

**UI:** responsive design, home page with image slider, animations.

**Security:** BCrypt password hashing, role-based access, seat check to prevent overbooking.

## Setup
1. Run `database/schema.sql` in MySQL Workbench.
2. Set environment variables `DB_PASSWORD` and `JWT_SECRET` (at least 32 characters).
3. Run `BackendApplication` from the `backend` project (port 8080).
4. Start the frontend:
   ```
   cd frontend
   npm install
   npm run dev
   ```
5. Open http://localhost:5173

## Create an Admin
Register a normal account, then run:
```sql
UPDATE eventsphere_ai.users
SET role_id = (SELECT id FROM eventsphere_ai.roles WHERE name = 'ROLE_ADMIN')
WHERE email = 'your-admin-email';
```

## API Documentation
http://localhost:8080/swagger-ui.html

## Planned
Payment, QR tickets, check-in and AI features.

## Developer
Krushna Karwal
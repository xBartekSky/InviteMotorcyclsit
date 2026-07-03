# Motorcycle Trip Organization System

## Project Description
This project is a complete Minimum Viable Product (MVP) system dedicated to the motorcycle community, designed to fill the functional gap between standard GPS navigation tools and instant messengers. The application supports the organization of safe group rides, solves the problem of group separation (e.g., at intersections), and allows for real-time localization of users, which directly improves safety.

## Key Features
* **Real-time Localization**: Precise tracking of motorcycle riders on an interactive map.
* **"Heartbeat" Mechanism**: A proprietary synchronization system (defaulting to a 1-second interval) that uses spatial filtering based on the Haversine formula to show riders within a defined radius (e.g., 5 km).
* **Social Features**: Creating group trips, inviting friends to ride together, and automatic proximity detection of other motorcyclists.
* **Motorcycle-Optimized UI**: Ergonomic interface with large buttons for use with motorcycle gloves and high-contrast design for readability in direct sunlight.

## System Architecture
The system utilizes a distributed Client-Server architecture.

### Backend (Server)
* **Technologies**: Java 17, Spring Boot, Spring Data JPA (Hibernate).
* **Database**: PostgreSQL.
* **Security**: JWT (JSON Web Token) authentication.
* **Build Tool**: Apache Maven.

### Frontend (Mobile App)
* **Technologies**: React Native, JavaScript.
* **Maps**: Google Maps SDK (via react-native-maps).
* **Communication**: Axios with interceptors for JWT token management.
* **State Management**: Context API.

## Database Model (ERD)
The system uses a relational database normalized to the Third Normal Form (3NF). Main entities include:
* **users**: User profile data and performance statistics.
* **location**: Geo-spatial data.
* **motorcycles**: User's virtual garage.
* **ride_invitations**: Social logic for invitations.
* **trip**: Information about planned or ongoing group rides.
* **trip_participants**: Many-to-many relationship linking users to trips.

---
*Project completed as part of an engineering thesis for the Computer Science degree, Kielce University of Technology (Kielce 2026).*

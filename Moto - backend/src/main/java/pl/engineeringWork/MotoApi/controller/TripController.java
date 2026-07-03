package pl.engineeringWork.MotoApi.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import pl.engineeringWork.MotoApi.model.Trip;
import pl.engineeringWork.MotoApi.model.User;
import pl.engineeringWork.MotoApi.repository.TripRepository;
import pl.engineeringWork.MotoApi.repository.UserRepository;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/trips")
@RequiredArgsConstructor
public class TripController {

    private final TripRepository tripRepository;
    private final UserRepository userRepository;


    @GetMapping
    public List<Trip> getAllTrips() {

        return tripRepository.findAllByTripDateAfterOrderByTripDateAsc(LocalDateTime.now());
    }

    @PostMapping
    public ResponseEntity<?> createTrip(@RequestBody Trip tripRequest, Authentication auth) {
        User organizer = userRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        tripRequest.setOrganizer(organizer);


        if (tripRequest.getTripDate() == null) {
            tripRequest.setTripDate(LocalDateTime.now().plusDays(1));
        }

        tripRequest.getParticipants().add(organizer);
        tripRepository.save(tripRequest);
        return ResponseEntity.ok("Trip created!");
    }


    @PostMapping("/{tripId}/join")
    public ResponseEntity<?> joinTrip(@PathVariable Long tripId, Authentication auth) {
        User user = userRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Trip trip = tripRepository.findById(tripId)
                .orElseThrow(() -> new RuntimeException("Trip not found"));

        trip.getParticipants().add(user);
        tripRepository.save(trip);

        return ResponseEntity.ok("Joined successfully!");
    }
}

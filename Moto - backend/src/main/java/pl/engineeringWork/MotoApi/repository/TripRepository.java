package pl.engineeringWork.MotoApi.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pl.engineeringWork.MotoApi.model.Trip;
import java.time.LocalDateTime;
import java.util.List;

public interface TripRepository extends JpaRepository<Trip, Long> {

    List<Trip> findAllByTripDateAfterOrderByTripDateAsc(LocalDateTime date);
}
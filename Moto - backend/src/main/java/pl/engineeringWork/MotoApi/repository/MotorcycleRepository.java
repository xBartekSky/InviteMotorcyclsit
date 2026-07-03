package pl.engineeringWork.MotoApi.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pl.engineeringWork.MotoApi.model.Motorcycle;
import pl.engineeringWork.MotoApi.model.User;

import java.util.List;
import java.util.Optional;

public interface MotorcycleRepository  extends JpaRepository<Motorcycle,Long> {
    List<Motorcycle> findByOwner(User owner);
    List<Motorcycle> findByOwnerEmail(String email);
    List<Motorcycle> findAllByOwnerEmail(String email);
    List<Motorcycle> findByOwnerOrderByIdAsc(User owner);
    Motorcycle motore = new Motorcycle();
}

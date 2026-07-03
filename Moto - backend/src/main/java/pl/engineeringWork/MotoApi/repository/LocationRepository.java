package pl.engineeringWork.MotoApi.repository;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;
import pl.engineeringWork.MotoApi.model.Location;
import pl.engineeringWork.MotoApi.model.User;

import java.util.Optional;

@Repository
public interface LocationRepository extends CrudRepository<Location, Long> {
    Optional<Location> findByUser(User user);
}

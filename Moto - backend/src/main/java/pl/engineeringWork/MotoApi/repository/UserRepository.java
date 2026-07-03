package pl.engineeringWork.MotoApi.repository;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import pl.engineeringWork.MotoApi.model.User;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface UserRepository extends CrudRepository<User, Long> {


    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    boolean existsByNickname(String nickname);

    @Query(value = """
    SELECT u.* FROM users u
    JOIN location l ON u.id = l.user_id
    WHERE u.email != :myEmail
    AND u.last_heartbeat > :threshold
    AND u.riding_status IN ('RIDING_SOLO', 'LOOKING_FOR_COMPANY')
    AND (
        6371 * 2 * asin(sqrt(
            power(sin((radians(l.latitude) - radians(:lat)) / 2), 2) +
            cos(radians(:lat)) * cos(radians(l.latitude)) *
            power(sin((radians(l.longitude) - radians(:lon)) / 2), 2)
        ))
    ) <= :radiusKm
""", nativeQuery = true)
    List<User> findNearbyActiveUsers(
            @Param("myEmail") String myEmail,
            @Param("lat") double lat,
            @Param("lon") double lon,
            @Param("radiusKm") double radiusKm,
            @Param("threshold") LocalDateTime threshold
    );
}

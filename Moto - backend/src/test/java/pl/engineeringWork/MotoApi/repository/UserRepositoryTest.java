package pl.engineeringWork.MotoApi.repository;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import pl.engineeringWork.MotoApi.model.Location;
import pl.engineeringWork.MotoApi.model.RidingStatus;
import pl.engineeringWork.MotoApi.model.User;

import java.time.LocalDateTime;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest // To klucz - uruchamia lekką bazę danych H2 tylko na czas testu
class UserRepositoryTest {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private LocationRepository locationRepository;

    @Test
    void shouldFindOnlyNearbyUsers_UsingHaversineFormula() {
        // --- 1. GIVEN (Przygotowanie danych w bazie H2) ---


        User me = createUser("me@test.com");



        User neighbor = createUser("neighbor@test.com");
        createLocation(neighbor, 52.2000, 21.0100);


        User farGuy = createUser("far@test.com");
        createLocation(farGuy, 54.3520, 18.6466);


        List<User> foundUsers = userRepository.findNearbyActiveUsers(
                "me@test.com",
                52.2297, 21.0122,
                10.0,
                LocalDateTime.now().minusHours(1)
        );


        assertThat(foundUsers).hasSize(1); // Lista ma mieć długość 1
        assertThat(foundUsers.get(0).getEmail()).isEqualTo("neighbor@test.com"); // To musi być sąsiad
    }


    private User createUser(String email) {
        User u = new User();
        u.setEmail(email);
        u.setPassword("pass");
        u.setNickname("Nick");


        u.setName("TestUser");


        u.setRidingStatus(RidingStatus.RIDING_SOLO);
        u.setLastHeartbeat(LocalDateTime.now());
        return userRepository.save(u);
    }

    private void createLocation(User u, double lat, double lon) {
        Location l = new Location();
        l.setUser(u);
        l.setLatitude(lat);
        l.setLongitude(lon);
        locationRepository.save(l);
    }
}
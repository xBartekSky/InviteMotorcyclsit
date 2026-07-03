package pl.engineeringWork.MotoApi.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import pl.engineeringWork.MotoApi.dto.LocationDTO;
import pl.engineeringWork.MotoApi.model.Location;
import pl.engineeringWork.MotoApi.model.User;
import pl.engineeringWork.MotoApi.repository.LocationRepository;
import pl.engineeringWork.MotoApi.repository.UserRepository;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class LocationService {

    private final LocationRepository locationRepository;
    private final UserRepository userRepository;

    public void updateUserLocation(String userEmail, LocationDTO locationDTO) {

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setLastHeartbeat(LocalDateTime.now());
        userRepository.save(user);

        Optional<Location> existingLoc = locationRepository.findByUser(user);

        if(existingLoc.isPresent()) {
            Location location = existingLoc.get();
            location.setLatitude(locationDTO.getLatitude());
            location.setLongitude(locationDTO.getLongitude());
            locationRepository.save(location);

        }else{
            Location newLocation = Location.builder()
                    .latitude(locationDTO.getLatitude())
                    .longitude(locationDTO.getLongitude())
                    .user(user)
                    .build();
            locationRepository.save(newLocation);

        }
    }
}

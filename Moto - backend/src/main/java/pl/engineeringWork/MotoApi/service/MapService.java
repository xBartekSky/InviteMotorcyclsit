package pl.engineeringWork.MotoApi.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import pl.engineeringWork.MotoApi.dto.RiderMapDTO;
import pl.engineeringWork.MotoApi.model.User;
import pl.engineeringWork.MotoApi.repository.UserRepository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MapService {

    private final UserRepository userRepository;

    public List<RiderMapDTO> getNearbyRiders(String myEmail, double radiusKm) {

        User me = userRepository.findByEmail(myEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (me.getLocation() == null) {
            return List.of();
        }


        double myLat = me.getLocation().getLatitude();
        double myLon = me.getLocation().getLongitude();
        LocalDateTime threshold = LocalDateTime.now().minusMinutes(15);


        List<User> nearbyUsers = userRepository.findNearbyActiveUsers(
                myEmail, myLat, myLon, radiusKm, threshold
        );


        return nearbyUsers.stream()
                .map(user -> RiderMapDTO.builder()
                        .userId(user.getId())
                        .nickname(user.getNickname())
                        .latitude(user.getLocation().getLatitude())
                        .longitude(user.getLocation().getLongitude())
                        .status(user.getRidingStatus())
                        .build())
                .collect(Collectors.toList());
    }
}
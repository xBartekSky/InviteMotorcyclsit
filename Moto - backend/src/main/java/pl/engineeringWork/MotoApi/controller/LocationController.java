package pl.engineeringWork.MotoApi.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import pl.engineeringWork.MotoApi.dto.LocationDTO;
import pl.engineeringWork.MotoApi.model.Location;
import pl.engineeringWork.MotoApi.service.LocationService;

@Controller
@RequestMapping("/api/locations")
@RequiredArgsConstructor
public class LocationController {

    private final LocationService locationService;

    @PostMapping
    public ResponseEntity<String> updateLocation(@RequestBody LocationDTO locationDTO, Authentication authentication) {

        String userEmail = authentication.getName();

        locationService.updateUserLocation(userEmail, locationDTO);

        return ResponseEntity.ok("Location updated");
    }
}

package pl.engineeringWork.MotoApi.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import pl.engineeringWork.MotoApi.dto.RiderMapDTO;
import pl.engineeringWork.MotoApi.service.MapService;

import java.util.List;

@RestController
@RequestMapping("/api/map")
@RequiredArgsConstructor
public class MapController {

    private final MapService mapService;

    @GetMapping("/riders")
    public ResponseEntity<List<RiderMapDTO>> getNearbyRiders(
            Authentication authentication,
            @RequestParam(defaultValue = "10.0") double radius
    ) {

        String myEmail = authentication.getName();

        return ResponseEntity.ok(
                mapService.getNearbyRiders(myEmail, radius)
        );
    }
}
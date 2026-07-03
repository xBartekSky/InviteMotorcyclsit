package pl.engineeringWork.MotoApi.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import pl.engineeringWork.MotoApi.dto.MotorcycleRequestDTO;
import pl.engineeringWork.MotoApi.dto.MotorcycleResponseDTO;
import pl.engineeringWork.MotoApi.repository.MotorcycleRepository;
import pl.engineeringWork.MotoApi.service.MotorcycleService;

import java.util.List;

@RestController
@RequestMapping("/api/motorcycles")
@RequiredArgsConstructor
public class MotorcycleController {

    private final MotorcycleService motorcycleService;


    @GetMapping
    public ResponseEntity<List<MotorcycleResponseDTO>> getMyMotorcycles(Authentication authentication) {
        return ResponseEntity.ok(motorcycleService.getMyMotorcycles(authentication.getName()));
    }


    @PostMapping
    public ResponseEntity<String> addMotorcycle(
            @RequestBody MotorcycleRequestDTO requestDTO,
            Authentication authentication
    ) {
        motorcycleService.addMotorcycle(authentication.getName(), requestDTO);
        return ResponseEntity.ok("Motorcycle added successfully");
    }


    @PutMapping("/{id}")
    public ResponseEntity<String> updateMotorcycle(
            @PathVariable Long id,
            @RequestBody MotorcycleRequestDTO requestDTO,
            Authentication authentication
    ) {
        motorcycleService.updateMotorcycle(authentication.getName(), id, requestDTO);
        return ResponseEntity.ok("Motorcycle updated successfully");
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteMotorcycle(
            @PathVariable Long id,
            Authentication authentication
    ) {
        motorcycleService.deleteMotorcycle(authentication.getName(), id);
        return ResponseEntity.ok("Motorcycle deleted successfully");
    }
    @PatchMapping("/set-active/{id}")
    public ResponseEntity<String> setPrimaryMotorcycle(
            @PathVariable Long id,
            Authentication authentication
    ) {
        motorcycleService.setPrimaryMotorcycle(authentication.getName(), id);
        return ResponseEntity.ok("Primary motorcycle changed");
    }
}

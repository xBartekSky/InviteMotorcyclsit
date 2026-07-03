package pl.engineeringWork.MotoApi.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import pl.engineeringWork.MotoApi.dto.UserResponseDTO;
import pl.engineeringWork.MotoApi.dto.UserUpdateDTO;
import pl.engineeringWork.MotoApi.model.User;
import pl.engineeringWork.MotoApi.model.RidingStatus;
import pl.engineeringWork.MotoApi.repository.UserRepository;
import pl.engineeringWork.MotoApi.service.UserService;

import java.io.IOException;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;
    private final UserRepository userRepository;


    @GetMapping("/me")
    public ResponseEntity<UserResponseDTO> getCurrentUser(Authentication authentication) {
        return ResponseEntity.ok(userService.getUserDetails(authentication.getName()));
    }


    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        return userRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }


    @PostMapping("/avatar")
    public ResponseEntity<String> uploadAvatar(@RequestParam("image") MultipartFile file, Authentication authentication) {
        try{
            userService.uploadAvatar(authentication.getName(), file);
            return ResponseEntity.ok("Avatar uploaded");
        }
        catch(IOException e) {
            return ResponseEntity.status(500).body("Upload file error");
        }
    }


    @PatchMapping("/status")
    public ResponseEntity<String> updateStatus(
            @RequestParam RidingStatus status,
            Authentication authentication
    ) {
        userService.changeRidingStatus(authentication.getName(), status);
        return ResponseEntity.ok("Status changed to: " + status);
    }


    @PutMapping("/me")
    public ResponseEntity<String> updateCurrentUser(
            @RequestBody UserUpdateDTO userUpdateDTO,
            Authentication authentication
    ) {
        userService.updateUserDetails(authentication.getName(), userUpdateDTO);
        return ResponseEntity.ok("User details updated successfully");
    }
}
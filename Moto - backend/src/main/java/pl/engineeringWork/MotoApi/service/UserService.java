package pl.engineeringWork.MotoApi.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import pl.engineeringWork.MotoApi.dto.UserResponseDTO;
import pl.engineeringWork.MotoApi.dto.UserUpdateDTO;
import pl.engineeringWork.MotoApi.model.RidingStatus;
import pl.engineeringWork.MotoApi.model.User;
import pl.engineeringWork.MotoApi.repository.UserRepository;

import java.io.IOException;
import java.util.Base64;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;

    public void uploadAvatar(String email, MultipartFile file) throws IOException {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setAvatar(file.getBytes());
        userRepository.save(user);
    }




    public UserResponseDTO getUserDetails(String email) {

        var user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        String base64Image = null;
        if(user.getAvatar() != null) {
            base64Image = Base64.getEncoder().encodeToString(user.getAvatar());
        }

        return UserResponseDTO.builder()
                .id(user.getId())
                .name(user.getName())
                .surname(user.getSurname())
                .nickname(user.getNickname())
                .role(user.getRole())
                .email(user.getEmail())
                .createdAt(user.getCreatedAt())
                .totalKilometers(user.getTotalKilometers())
                .totalTrips(user.getTotalTrips())
                .avatarBase64(base64Image)
                .ridingStatus(user.getRidingStatus())

                .build();
    }
    @Transactional
    public void changeRidingStatus(String email, RidingStatus newStatus) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setRidingStatus(newStatus);
        userRepository.save(user);
    }
    public void updateUserDetails(String email, UserUpdateDTO dto) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (dto.getName() != null) user.setName(dto.getName());
        if (dto.getSurname() != null) user.setSurname(dto.getSurname());
        if (dto.getNickname() != null) user.setNickname(dto.getNickname());

        userRepository.save(user);
    }
    public User findById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}


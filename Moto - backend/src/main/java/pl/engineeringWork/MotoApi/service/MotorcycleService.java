package pl.engineeringWork.MotoApi.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pl.engineeringWork.MotoApi.dto.MotorcycleRequestDTO;
import pl.engineeringWork.MotoApi.dto.MotorcycleResponseDTO;
import pl.engineeringWork.MotoApi.model.Motorcycle;
import pl.engineeringWork.MotoApi.model.User;
import pl.engineeringWork.MotoApi.repository.MotorcycleRepository;
import pl.engineeringWork.MotoApi.repository.UserRepository;

import java.util.Base64;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MotorcycleService {

    private final MotorcycleRepository motorcycleRepository;
    private final UserRepository userRepository;


    @Transactional(readOnly = true)
    public List<MotorcycleResponseDTO> getMyMotorcycles(String userEmail) {
        User user = getUserByEmail(userEmail);
        return motorcycleRepository.findByOwnerOrderByIdAsc(user).stream()
                .map(this::mapToResponseDTO)
                .collect(Collectors.toList());
    }


    @Transactional
    public void addMotorcycle(String userEmail, MotorcycleRequestDTO dto) {
        User owner = getUserByEmail(userEmail);

        Motorcycle motorcycle = Motorcycle.builder()
                .brand(dto.getBrand())
                .model(dto.getModel())
                .capacity(dto.getCapacity())
                .productionYear(dto.getProductionYear())
                .plateNumber(dto.getPlateNumber())
                .owner(owner)
                .avatar(decodeBase64(dto.getImageBase64()))
                .build();

        motorcycleRepository.save(motorcycle);
    }


    @Transactional
    public void updateMotorcycle(String userEmail, Long motorcycleId, MotorcycleRequestDTO dto) {
        Motorcycle motorcycle = getMotorcycleIfOwner(userEmail, motorcycleId);


        motorcycle.setBrand(dto.getBrand());
        motorcycle.setModel(dto.getModel());
        motorcycle.setCapacity(dto.getCapacity());
        motorcycle.setProductionYear(dto.getProductionYear());
        motorcycle.setPlateNumber(dto.getPlateNumber());


        if (dto.getImageBase64() != null && !dto.getImageBase64().isEmpty()) {
            motorcycle.setAvatar(decodeBase64(dto.getImageBase64()));
        }

        motorcycleRepository.save(motorcycle);
    }


    @Transactional
    public void deleteMotorcycle(String userEmail, Long motorcycleId) {
        Motorcycle motorcycle = getMotorcycleIfOwner(userEmail, motorcycleId);
        motorcycleRepository.delete(motorcycle);
    }


    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }


    private Motorcycle getMotorcycleIfOwner(String userEmail, Long motorcycleId) {
        Motorcycle motorcycle = motorcycleRepository.findById(motorcycleId)
                .orElseThrow(() -> new RuntimeException("Motorcycle not found"));

        if (!motorcycle.getOwner().getEmail().equals(userEmail)) {
            throw new RuntimeException("Unauthorized: You are not the owner of this motorcycle");
        }
        return motorcycle;
    }


    private byte[] decodeBase64(String base64String) {
        if (base64String == null || base64String.isEmpty()) {
            return null;
        }
        try {

            if (base64String.contains(",")) {
                base64String = base64String.split(",")[1];
            }
            return Base64.getDecoder().decode(base64String);
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Invalid Base64 image format");
        }
    }

    @Transactional
    public void setPrimaryMotorcycle(String userEmail, Long motorcycleId) {
        User owner = getUserByEmail(userEmail);
        Motorcycle motorcycle = getMotorcycleIfOwner(userEmail, motorcycleId);


        deactivateAllUserMotorcycles(owner);


        motorcycle.setActive(true);
        motorcycleRepository.save(motorcycle);
    }


    private void deactivateAllUserMotorcycles(User owner) {
        List<Motorcycle> userBikes = motorcycleRepository.findByOwner(owner);
        for (Motorcycle bike : userBikes) {
            bike.setActive(false);
        }
        motorcycleRepository.saveAll(userBikes);
    }


    private MotorcycleResponseDTO mapToResponseDTO(Motorcycle motorcycle) {
        String base64Image = null;
        if (motorcycle.getAvatar() != null && motorcycle.getAvatar().length > 0) {
            base64Image = Base64.getEncoder().encodeToString(motorcycle.getAvatar());
        }

        return MotorcycleResponseDTO.builder()
                .id(motorcycle.getId())
                .brand(motorcycle.getBrand())
                .model(motorcycle.getModel())
                .capacity(motorcycle.getCapacity())
                .productionYear(motorcycle.getProductionYear())
                .plateNumber(motorcycle.getPlateNumber())
                .imageBase64(base64Image)
                .isActive(motorcycle.isActive())
                .build();
    }
}
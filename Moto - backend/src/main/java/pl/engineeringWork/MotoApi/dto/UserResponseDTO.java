package pl.engineeringWork.MotoApi.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import pl.engineeringWork.MotoApi.model.RidingStatus;
import pl.engineeringWork.MotoApi.model.Role;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class UserResponseDTO {
    private Long id;
    private String name;
    private String surname;
    private String email;
    private String nickname;
    private Role role;
    private LocalDateTime createdAt;
    private Integer totalTrips;
    private Double totalKilometers;
    private String avatarBase64;
    private RidingStatus ridingStatus;
}

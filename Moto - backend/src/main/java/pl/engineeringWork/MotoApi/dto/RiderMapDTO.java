package pl.engineeringWork.MotoApi.dto;

import lombok.Builder;
import lombok.Data;
import pl.engineeringWork.MotoApi.model.RidingStatus;

@Data
@Builder
public class RiderMapDTO {
    private String nickname;
    private double latitude;
    private double longitude;
    private String avatarBase64;
    private RidingStatus status;
    private Long userId;
}

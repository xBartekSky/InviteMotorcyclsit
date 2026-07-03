package pl.engineeringWork.MotoApi.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
@AllArgsConstructor
public class InvitationDTO {
    private Long invitationId;
    private Long senderId;
    private String senderNickname;
    private String senderAvatarUrl;
    private Double senderLat;
    private Double senderLon;
}
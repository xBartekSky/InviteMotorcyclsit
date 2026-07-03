package pl.engineeringWork.MotoApi.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pl.engineeringWork.MotoApi.dto.InvitationDTO;
import pl.engineeringWork.MotoApi.model.*;
import pl.engineeringWork.MotoApi.repository.RideInvitationRepository;
import pl.engineeringWork.MotoApi.repository.UserRepository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class InvitationService {

    private final RideInvitationRepository invitationRepository;
    private final UserRepository userRepository;

    @Transactional
    public void sendInvitation(String senderEmail, Long receiverId) {
        User sender = userRepository.findByEmail(senderEmail)
                .orElseThrow(() -> new RuntimeException("Sender not found"));

        User receiver = userRepository.findById(receiverId)
                .orElseThrow(() -> new RuntimeException("Receiver not found"));


        if (sender.getId() == receiver.getId()) {
            throw new IllegalArgumentException("You cannot invite yourself.");
        }


        boolean alreadyInvited = invitationRepository.existsBySenderAndReceiverAndStatus(
                sender, receiver, InvitationStatus.PENDING
        );
        if (alreadyInvited) {
            throw new IllegalStateException("Invitation already sent and pending.");
        }

        RideInvitation invitation = RideInvitation.builder()
                .sender(sender)
                .receiver(receiver)
                .status(InvitationStatus.PENDING)
                .createdAt(LocalDateTime.now())
                .build();

        invitationRepository.save(invitation);
    }


    public List<InvitationDTO> getPendingInvitations(String userEmail) {
        User receiver = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return invitationRepository.findByReceiverAndStatus(receiver, InvitationStatus.PENDING)
                .stream()
                .map(inv -> {

                    Double lat = null;
                    Double lon = null;


                    if (inv.getSender().getLocation() != null) {
                        lat = inv.getSender().getLocation().getLatitude();
                        lon = inv.getSender().getLocation().getLongitude();
                    }
                    // -------------------------------------

                    return InvitationDTO.builder()
                            .invitationId(inv.getId())
                            .senderId(inv.getSender().getId())
                            .senderNickname(inv.getSender().getNickname())

                            .senderLat(lat)
                            .senderLon(lon)
                            .build();
                })
                .collect(Collectors.toList());
    }

    @Transactional
    public void respondToInvitation(String userEmail, Long invitationId, boolean accept) {
        RideInvitation invitation = invitationRepository.findById(invitationId)
                .orElseThrow(() -> new RuntimeException("Invitation not found"));

        User currentUser = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (invitation.getReceiver().getId() != currentUser.getId()) {
            throw new SecurityException("This invitation is not for you!");
        }

        if (invitation.getStatus() != InvitationStatus.PENDING) {
            throw new IllegalStateException("Invitation is already processed.");
        }

        if (accept) {

            invitation.setStatus(InvitationStatus.ACCEPTED);


            User sender = invitation.getSender();
            User receiver = currentUser;


            sender.incrementTrips();
            receiver.incrementTrips();


            userRepository.save(sender);
            userRepository.save(receiver);

        } else {
            invitation.setStatus(InvitationStatus.DECLINED);
        }


        invitationRepository.save(invitation);
    }
}
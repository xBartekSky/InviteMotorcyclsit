package pl.engineeringWork.MotoApi.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import pl.engineeringWork.MotoApi.dto.InvitationDTO;
import pl.engineeringWork.MotoApi.service.InvitationService;

import java.util.List;

@RestController
@RequestMapping("/api/invitations")
@RequiredArgsConstructor
public class InvitationController {

    private final InvitationService invitationService;


    @PostMapping("/{receiverId}")
    public ResponseEntity<String> sendInvitation(Authentication auth, @PathVariable Long receiverId) {
        try {
            invitationService.sendInvitation(auth.getName(), receiverId);
            return ResponseEntity.ok("Invitation sent successfully");
        } catch (IllegalStateException | IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }


    @GetMapping("/pending")
    public ResponseEntity<List<InvitationDTO>> getPending(Authentication auth) {
        return ResponseEntity.ok(invitationService.getPendingInvitations(auth.getName()));
    }


    @PutMapping("/{id}/accept")
    public ResponseEntity<String> acceptInvitation(Authentication auth, @PathVariable Long id) {
        try {
            invitationService.respondToInvitation(auth.getName(), id, true);
            return ResponseEntity.ok("Invitation Accepted");
        } catch (SecurityException e) {
            return ResponseEntity.status(403).body("Unauthorized");
        }
    }


    @PutMapping("/{id}/decline")
    public ResponseEntity<String> declineInvitation(Authentication auth, @PathVariable Long id) {
        invitationService.respondToInvitation(auth.getName(), id, false);
        return ResponseEntity.ok("Invitation Declined");
    }
}
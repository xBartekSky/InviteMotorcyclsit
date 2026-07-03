package pl.engineeringWork.MotoApi.service;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import pl.engineeringWork.MotoApi.model.InvitationStatus;
import pl.engineeringWork.MotoApi.model.RideInvitation;
import pl.engineeringWork.MotoApi.model.User;
import pl.engineeringWork.MotoApi.repository.RideInvitationRepository;
import pl.engineeringWork.MotoApi.repository.UserRepository;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class InvitationServiceTest {

    @Mock
    private RideInvitationRepository invitationRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private InvitationService invitationService;

    // --- TEST 1: Próba zaproszenia samego siebie ---
    @Test
    void shouldThrowException_WhenInvitingSelf() {
        // GIVEN
        String email = "me@test.com";
        User user = new User();
        user.setId(1L);
        user.setEmail(email);


        when(userRepository.findByEmail(email)).thenReturn(Optional.of(user));
        when(userRepository.findById(1L)).thenReturn(Optional.of(user));

        // WHEN & THEN (Oczekujemy błędu)
        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> {
            invitationService.sendInvitation(email, 1L);
        });

        assertEquals("You cannot invite yourself.", exception.getMessage());
    }

    // --- TEST 2: Poprawne wysłanie zaproszenia ---
    @Test
    void shouldSendInvitation_WhenDataIsCorrect() {
        // GIVEN
        User sender = new User(); sender.setId(1L); sender.setEmail("sender@test.com");
        User receiver = new User(); receiver.setId(2L); // Inne ID

        when(userRepository.findByEmail("sender@test.com")).thenReturn(Optional.of(sender));
        when(userRepository.findById(2L)).thenReturn(Optional.of(receiver));

        when(invitationRepository.existsBySenderAndReceiverAndStatus(any(), any(), any()))
                .thenReturn(false);

        // WHEN
        invitationService.sendInvitation("sender@test.com", 2L);

        // THEN

        verify(invitationRepository, times(1)).save(any(RideInvitation.class));
    }

    // --- TEST 3: Akceptacja zaproszenia i inkrementacja liczby tras ---
    @Test
    void shouldAcceptInvitation_AndIncrementTrips() {
        // GIVEN
        User sender = new User(); sender.setId(1L); sender.setTotalTrips(0);
        User receiver = new User(); receiver.setId(2L); receiver.setEmail("receiver@test.com"); receiver.setTotalTrips(5);

        RideInvitation invitation = new RideInvitation();
        invitation.setId(100L);
        invitation.setSender(sender);
        invitation.setReceiver(receiver);
        invitation.setStatus(InvitationStatus.PENDING);

        when(invitationRepository.findById(100L)).thenReturn(Optional.of(invitation));
        when(userRepository.findByEmail("receiver@test.com")).thenReturn(Optional.of(receiver));

        // WHEN
        invitationService.respondToInvitation("receiver@test.com", 100L, true);

        // THEN
        assertEquals(InvitationStatus.ACCEPTED, invitation.getStatus());

        verify(invitationRepository).save(invitation);

        verify(userRepository).save(sender);
        verify(userRepository).save(receiver);
    }

    // --- TEST 4: Próba akceptacji cudzego zaproszenia ---
    @Test
    void shouldThrowException_WhenRespondingToNotOwnInvitation() {
        // GIVEN
        User actualReceiver = new User(); actualReceiver.setId(2L);
        User hacker = new User(); hacker.setId(99L); hacker.setEmail("hacker@test.com");

        RideInvitation invitation = new RideInvitation();
        invitation.setReceiver(actualReceiver);

        when(invitationRepository.findById(1L)).thenReturn(Optional.of(invitation));
        when(userRepository.findByEmail("hacker@test.com")).thenReturn(Optional.of(hacker));

        // WHEN & THEN
        assertThrows(SecurityException.class, () -> {
            invitationService.respondToInvitation("hacker@test.com", 1L, true);
        });
    }
}
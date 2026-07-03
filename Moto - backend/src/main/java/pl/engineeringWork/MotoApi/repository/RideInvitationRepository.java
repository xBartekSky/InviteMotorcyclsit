package pl.engineeringWork.MotoApi.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import pl.engineeringWork.MotoApi.model.InvitationStatus;
import pl.engineeringWork.MotoApi.model.RideInvitation;
import pl.engineeringWork.MotoApi.model.User;

import java.util.List;

@Repository
public interface RideInvitationRepository extends JpaRepository<RideInvitation, Long> {


    List<RideInvitation> findByReceiverAndStatus(User receiver, InvitationStatus status);

    RideInvitation ride = new RideInvitation();
    boolean existsBySenderAndReceiverAndStatus(User sender, User receiver, InvitationStatus status);
}
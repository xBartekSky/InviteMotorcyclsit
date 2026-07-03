package pl.engineeringWork.MotoApi.model;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.domain.Example;


import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "motorcycles")
public class Motorcycle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String brand;

    @Column(nullable = false)
    private String model;

    private Integer capacity;

    public <S extends Motorcycle> List<S> findAll(Example<S> example) {
        return List.of();
    }

    private Integer productionYear;

    private String plateNumber;

    @Builder.Default
    @Column(name = "is_active", nullable = false)
    private boolean isActive = false;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User owner;

    @Column(name="avatar")
    private byte[] avatar;

}

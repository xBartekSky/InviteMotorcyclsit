package pl.engineeringWork.MotoApi.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.*;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Trip {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String description;
    private String startPoint;
    private String endPoint;
    private LocalDateTime tripDate;

    @ToString.Exclude
    @EqualsAndHashCode.Exclude
    @ManyToOne

    @JsonIgnoreProperties({"motorcycles", "password", "authorities", "trips"})
    private User organizer;

    @ToString.Exclude
    @EqualsAndHashCode.Exclude
    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "trip_participants",
            joinColumns = @JoinColumn(name = "trip_id"),
            inverseJoinColumns = @JoinColumn(name = "user_id")
    )
    @Builder.Default
    @JsonIgnoreProperties({"motorcycles", "password", "authorities", "trips"})
    private Set<User> participants = new HashSet<>();
}
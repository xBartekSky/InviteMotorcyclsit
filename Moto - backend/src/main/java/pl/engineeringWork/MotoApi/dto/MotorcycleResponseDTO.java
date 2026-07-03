package pl.engineeringWork.MotoApi.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Builder
@Data
@AllArgsConstructor
@NoArgsConstructor
public class MotorcycleResponseDTO {
    private Long id;
    private String brand;
    private String model;
    private int capacity;
    private int productionYear;
    private String plateNumber;
    private String imageBase64;
    private boolean isActive;
}

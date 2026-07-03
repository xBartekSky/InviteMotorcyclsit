package pl.engineeringWork.MotoApi.dto;

import lombok.Data;

@Data
public class UserUpdateDTO {
    private String name;
    private String surname;
    private String nickname;
}
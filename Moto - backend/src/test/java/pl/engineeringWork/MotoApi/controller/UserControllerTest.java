package pl.engineeringWork.MotoApi.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.security.core.userdetails.UserDetailsService;

import pl.engineeringWork.MotoApi.config.JwtService;
import pl.engineeringWork.MotoApi.model.User;
import pl.engineeringWork.MotoApi.service.UserService;
import pl.engineeringWork.MotoApi.repository.UserRepository;

import java.util.Optional; // <--- WAŻNY IMPORT

import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(UserController.class)
@AutoConfigureMockMvc(addFilters = false)
class UserControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private UserService userService;

    @MockitoBean
    private JwtService jwtService;

    @MockitoBean
    private UserDetailsService userDetailsService;

    @MockitoBean
    private UserRepository userRepository;

    @Test
    void shouldReturnUserProfile_WhenUserExists() throws Exception {

        User user = new User();
        user.setId(1L);
        user.setEmail("test@api.com");
        user.setNickname("Motocyklista");


        given(userRepository.findById(1L)).willReturn(Optional.of(user));


        given(userService.findById(1L)).willReturn(user);


        mockMvc.perform(get("/api/users/1")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("test@api.com"))
                .andExpect(jsonPath("$.nickname").value("Motocyklista"));
    }
}
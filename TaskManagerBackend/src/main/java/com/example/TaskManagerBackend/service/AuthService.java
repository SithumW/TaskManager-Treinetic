package com.example.TaskManagerBackend.service;

import com.example.TaskManagerBackend.Security.JwtUtil;
import com.example.TaskManagerBackend.dto.AuthResponse;
import com.example.TaskManagerBackend.dto.LoginRequest;
import com.example.TaskManagerBackend.dto.RegisterRequest;
import com.example.TaskManagerBackend.model.User;
import com.example.TaskManagerBackend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private PasswordEncoder passwordEncoder;


    public String register(RegisterRequest request){

        System.out.println("Reach here");

        if (userRepository.findByUsername(request.getUsername()).isPresent()){
            throw new RuntimeException("Username Already Exists");
        }
        System.out.println("Reach here2");

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setEmail(request.getEmail());
        user.setFirstname(request.getFirstname());
        user.setLastname(request.getLastname());
        System.out.println("Reach here3");

        userRepository.save(user);

        System.out.println("Reach here4");

        return "User Registered";
}

    public AuthResponse login(LoginRequest request){

        System.out.println("Reached11");

        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(()-> new RuntimeException("User not found"));

        System.out.println("Reached12");

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())){
            throw new RuntimeException("Invalid Password");
        }
        System.out.println("Reached13");

        String token =  jwtUtil.generateToken(user.getUsername());

        AuthResponse authResponse = new AuthResponse();
        authResponse.setToken(token);
        return authResponse;
    }



}

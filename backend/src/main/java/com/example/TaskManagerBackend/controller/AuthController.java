package com.example.TaskManagerBackend.controller;


import com.example.TaskManagerBackend.Security.JwtUtil;
import com.example.TaskManagerBackend.dto.AuthResponse;
import com.example.TaskManagerBackend.dto.LoginRequest;
import com.example.TaskManagerBackend.dto.RegisterRequest;
import com.example.TaskManagerBackend.model.User;
import com.example.TaskManagerBackend.repository.UserRepository;
import com.example.TaskManagerBackend.service.AuthService;
import jakarta.validation.Valid;
import org.apache.coyote.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Collections;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    //Register
    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest request){
       
        String message = authService.register(request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(Collections.singletonMap("message", message));
    }

    //Login
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request){

        AuthResponse authResponse = authService.login(request);
        return ResponseEntity.ok(authResponse);

    }
}

package com.example.TaskManagerBackend.controller;


import com.example.TaskManagerBackend.Security.JwtUtil;
import com.example.TaskManagerBackend.dto.AuthResponse;
import com.example.TaskManagerBackend.dto.LoginRequest;
import com.example.TaskManagerBackend.dto.RegisterRequest;
import com.example.TaskManagerBackend.model.User;
import com.example.TaskManagerBackend.repository.UserRepository;
import com.example.TaskManagerBackend.service.AuthService;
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

    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody RegisterRequest request){

        try{
            String message = authService.register(request);

            return  ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(Collections.singletonMap("message",message).toString());
        }catch (Exception e){
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(Collections.singletonMap("Error", e.getMessage()).toString());
        }


    }



    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request){

        try{
            System.out.println("Reached1");

            AuthResponse authResponse = authService.login(request);
            System.out.println("Reached2");

            return ResponseEntity.ok(authResponse);
        }catch (RuntimeException e){
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(Collections.singletonMap("Error", e.getMessage()));
        }
    }
}

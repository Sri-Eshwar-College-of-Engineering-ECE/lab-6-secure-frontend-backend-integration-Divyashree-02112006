package com.example.demo1.controller;

import com.example.demo1.dto.*;
import com.example.demo1.entity.User;
import com.example.demo1.service.UserService;
import com.example.demo1.config.JwtUtil;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserService service;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return service.save(user);
    }

    @PostMapping("/login")
    public AuthResponse login(@RequestBody AuthRequest request) {

        User user = service.findByUsername(request.getUsername());

        if (user != null &&
                user.getPassword().equals(request.getPassword())) {

            String token = jwtUtil.generateToken(user.getUsername());
            return new AuthResponse(token);
        }

        throw new RuntimeException("Invalid credentials");
    }
}
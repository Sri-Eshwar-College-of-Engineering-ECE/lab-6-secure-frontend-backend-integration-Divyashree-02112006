package com.example.demo1.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/admin")
public class AdminController {

    @GetMapping("/test")
    public String adminOnly() {
        return "Admin access granted!";
    }
}
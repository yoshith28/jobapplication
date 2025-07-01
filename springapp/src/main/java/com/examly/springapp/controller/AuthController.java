package com.examly.springapp.controller;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.User;

@RestController
@RequestMapping("/auth/user")
public class AuthController {

    @PostMapping("/register")
    public User userRegistration(@RequestBody User user) {
        return user;

    }

    @PostMapping("/login")
    public User userLogin(@RequestBody User user) {
        return user;
    }

}

package com.examly.springapp.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Application;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {
    
    @PostMapping
    public ResponseEntity<Application> createJob(@RequestBody Application application) {
        Application app = 
    }


}

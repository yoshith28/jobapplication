package com.examly.springapp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.exception.AlreadyAppliedForJobException;
import com.examly.springapp.model.Application;
import com.examly.springapp.service.ApplicationService;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {
    @Autowired
    ApplicationService applicationService;
    @PostMapping
    public ResponseEntity<Application> createJob(@RequestBody Application application) {
        Application app = applicationService.saveApplication(application);
        if(app != null) {
            return new ResponseEntity<>(app, HttpStatus.valueOf(201));
        }
        throw new AlreadyAppliedForJobException();
    }

    @GetMapping
    public ResponseEntity<List<Application>> getAllApplications() {
        List<Application> applications = applicationService.getAllApllications();
        if(!applications.isEmpty()) {
            return new ResponseEntity<>(applications.isEmpty)
        }
    }

    


}

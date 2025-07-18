package com.examly.springapp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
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
    public ResponseEntity<Application> createApplication(@RequestBody Application application) {
        Application app = applicationService.saveApplication(application);
        if(app != null) {
            return new ResponseEntity<>(app, HttpStatus.valueOf(201));
        }
        throw new AlreadyAppliedForJobException("Already applied for this job");
    }

    @GetMapping
    public ResponseEntity<List<Application>> getAllApplications() {
        List<Application> applications = applicationService.getAllApplications();
        if(!applications.isEmpty()) {
            return new ResponseEntity<>(applications, HttpStatus.valueOf(200));
        }
        return new ResponseEntity<>(HttpStatus.valueOf(404));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Application> getApplicationById(@PathVariable int id) {
        Application application = applicationService.getApplicationById(id);
        if(application != null) {
            return new ResponseEntity<>(application, HttpStatus.valueOf(200));
        }
        return new ResponseEntity<>(HttpStatus.valueOf(404));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Application> updateApplicationBy(@RequestBody Application application , @PathVariable int id) {
        Application app = applicationService.upadteApplication(id, application);
        if(app != null) {
            return new ResponseEntity<>(app, HttpStatus.valueOf(200));
        }
        return new ResponseEntity<>(HttpStatus.valueOf(404));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteApplication(@PathVariable int id) {
        boolean flag = applicationService.deleteApplication(id);
        if(flag) {
            return new ResponseEntity<>(HttpStatus.valueOf(204));
        }
        return new ResponseEntity<>(HttpStatus.valueOf(404));

    }


    


}

package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Job;
import com.examly.springapp.service.JobService;

import java.util.*;
@RestController
public class TestController {

    @Autowired
    JobService jobService;
    @GetMapping("/api/test/welcome")
    public String welcome()
    {
        return "Welcome to Job Application Project";
    }

    @GetMapping("api/test/job")
    public List<Job> getJobs()
    {
        return jobService.getJobs();
    }
}

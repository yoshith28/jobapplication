package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Job;
import com.examly.springapp.service.JobService;

import java.util.*;
@RestController
public class TestController {

    List<Job> li = null;
    TestController() {
        li = new ArrayList<>();
        li.add(new Job(1,"associate","training","lti","bhubaneshwar"));
        li.add(new Job(2,"specialist","thinking","mindtree","Mumbai"));
        li.add(new Job(3,"developer","development","ltimindtree","hyderabad"));

    }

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
            
    }
}

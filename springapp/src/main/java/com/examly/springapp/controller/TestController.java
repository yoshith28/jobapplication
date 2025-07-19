package com.examly.springapp.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Job;

import java.util.*;
@RestController
public class TestController {

    List<Job> li = null;
    TestController() {
        li = new ArrayList<>();
        li.add(new Job("associate","training","lti","bhubaneshwar"));
        li.add(new Job("specialist","thinking","mindtree","Mumbai"));
        li.add(new Job("developer","development","ltimindtree","hyderabad"));

    }

    @GetMapping("/api/test/welcome")
    public String welcome()
    {
        return "Welcome to Job Application Project";
    }

    @GetMapping("api/test/job")
    public List<Job> getJobs()
    {
        return li;
    }
}

package com.examly.springapp.controller;

import java.util.List;
import java.util.Optional;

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

import com.examly.springapp.model.Job;
import com.examly.springapp.service.JobServiceImpl;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    @Autowired
    JobServiceImpl jobServiceImpl;

    @PostMapping
    public ResponseEntity<Job> addJob(@RequestBody Job job) {
        boolean flag = jobServiceImpl.addJob(job);
        if(!flag) {
            return new ResponseEntity<>(job, HttpStatus.valueOf(201));

        }
        return new ResponseEntity<>(HttpStatus.valueOf(500));

    }

    @PutMapping("/{jobId}")
    public ResponseEntity<Job> updateJob(@RequestBody Job job, @PathVariable int jobId) {
        Job j = jobServiceImpl.updateJob(job, jobId);
        if(j != null) {
            return new ResponseEntity<>(j, HttpStatus.valueOf(200));
        }
        return new ResponseEntity<>(HttpStatus.valueOf(500));
    }

    @GetMapping
    public ResponseEntity<List<Job>> getJobs() {
        List<Job> jobs = jobServiceImpl.getJobs();
        if(jobs != null) {
            return new ResponseEntity<>(jobs, HttpStatus.valueOf(200));
        }
        return new ResponseEntity<>(HttpStatus.valueOf(500));
    }

    @GetMapping("/{jobId}")
    public ResponseEntity<Optional<Job>> getJobById(@PathVariable int jobId) {
        Optional<Job> job = jobServiceImpl.getJobById(jobId);
        if(job.isPresent()) {
            return new ResponseEntity<>(job, HttpStatus.valueOf(200));
        }
        return new ResponseEntity<>(HttpStatus.valueOf(500));
    }

    @DeleteMapping("/{jobId}")
    public ResponseEntity<Boolean> deleteJobById(@PathVariable int jobId) {
        boolean flag = jobServiceImpl.deleteJobById(jobId);

        if(flag) {
            return new ResponseEntity<>(flag, HttpStatus.valueOf(200));
        }
        return new ResponseEntity<>(HttpStatus.valueOf(500));
    }

}

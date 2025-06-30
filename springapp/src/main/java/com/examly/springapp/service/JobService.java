package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import com.examly.springapp.model.Job;

public interface JobService {
    boolean addJob(Job job);
    
    Job updateJob(Job job, int jobId);

    Job createJob(Job job);

    Optional<Job> getJobById(int id);

    List<Job> getAllJobs();

    void deleteJob(int id);



}

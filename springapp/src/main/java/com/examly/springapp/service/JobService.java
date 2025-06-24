package com.examly.springapp.service;

import com.examly.springapp.model.Job;

public interface JobService {
    Job addJob(Job job);
    
    Job updateJob(Job job, int jobId);

}

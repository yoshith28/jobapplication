package com.examly.springapp.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Job;
import com.examly.springapp.repository.JobRepository;

@Service
public class JobServiceImpl implements JobService {

    @Autowired
    JobRepository jobRepository;
    @Override
    public boolean addJob(Job job) {
        Optional<Job> op = jobRepository.findById(job.getJobId());
        if(op.isEmpty()) {
            jobRepository.save(job);
            return true;
        }
        return false;
    }

    @Override
    public Job updateJob(Job job, int jobId) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'updateJob'");
    }

    

}

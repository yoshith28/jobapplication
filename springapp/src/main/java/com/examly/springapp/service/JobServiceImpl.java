
package com.examly.springapp.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.exception.InvalidDateException;
import com.examly.springapp.exception.InvalidUserException;
import com.examly.springapp.exception.JobNotFoundException;
import com.examly.springapp.exception.UserNotExists;
import com.examly.springapp.model.Job;
import com.examly.springapp.repository.JobRepository;
import com.examly.springapp.repository.UserRepo;

@Service
public class JobServiceImpl implements JobService {
    @Autowired
    JobRepository jobRepository;
    @Autowired
    UserRepo userRepo;
    @Override
    public Job createJob(Job job) {
        job.setPostedDate(LocalDate.now());
        job = jobRepository.save(job);
        return job;
    }
    @Override
    public Job updateJob(Job job, int jobId) {
        if (jobRepository.existsById(jobId)) {
            job.setJobId(jobId);
            return jobRepository.save(job);
        }
        return null;
    }
    @Override
    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }
    @Override
    public Job getJobById(int jobId) {
        return jobRepository.findById(jobId).orElse(null);
    }
    @Override
    public boolean deleteJob(int jobId) {
        if (jobRepository.existsById(jobId)) {
            jobRepository.deleteById(jobId);
            return true;
        }
        return false;
    }

}


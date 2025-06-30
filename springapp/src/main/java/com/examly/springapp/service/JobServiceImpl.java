package com.examly.springapp.service;

import java.util.List;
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
        if(!op.isEmpty()) {
            jobRepository.save(job);
            return true;
        }
        return false;
    }

    @Override
    public Job updateJob(Job job, int jobId) {
        Optional<Job> op = jobRepository.findById(jobId);
        if(!op.isEmpty()) {
            Job j = op.get();
            j.setTitle(job.getTitle());
            j.setDescription(job.getDescription());
            j.setCompany(job.getCompany());
            j.setLocation(job.getLocation());
            return jobRepository.save(j);
        }
        return null;
        
    }

    public List<Job> getJobs() {
        return jobRepository.findAll();
    }

    public Optional<Job> getJobById(int jobId) {
        return jobRepository.findById(jobId);
        
    }
    

    public boolean deleteJobById(int jobId) {
        Optional<Job> op = jobRepository.findById(jobId);
        Job job = op.get();
        if(job != null) {
            jobRepository.deleteById(jobId);
            return true;
        }
        return false;
    }

    @Override
    public Job createJob(Job job) {
        return jobRepository.save(job);
    }

    @Override
    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    @Override
    public void deleteJob(int id) {
        jobRepository.deleteById(id);
    }

    

}

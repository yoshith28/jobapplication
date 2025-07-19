package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Job;
import com.examly.springapp.repository.JobRepository;
import com.examly.springapp.repository.ApplicationRepo;
import com.examly.springapp.model.Application;

@Service
public class JobServiceImpl implements JobService {

    @Autowired
    JobRepository jobRepository;
    @Autowired
    ApplicationRepo applicationRepo;
    @Override
    public Job createJob(Job job) {
        
        return jobRepository.save(job); 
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
    


    @Override
    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    @Override
    public boolean deleteJob(int id) {
        Job job = jobRepository.findById(id).orElse(null);
        if(job != null) {
            jobRepository.deleteById(id);
            return true;
        }
        return false;
    }

    
public List<Job> getJobsByUserId(Long userId) {
        List<Application> applications = applicationRepo.findByUser_UserId(userId);
        return applications.stream()
                           .map(Application::getJob)
                           .distinct()
                           .collect(Collectors.toList());
    }


}

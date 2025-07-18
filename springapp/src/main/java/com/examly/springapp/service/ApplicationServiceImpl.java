package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.exception.AlreadyAppliedForJobException;
import com.examly.springapp.model.Application;
import com.examly.springapp.repository.ApplicationRepo;
@Service
public class ApplicationServiceImpl implements ApplicationService {
    
    @Autowired
    private ApplicationRepo applicationRepo;
    @Override
    public Application saveApplication(Application application) {
        // Application app = applicationRepo.findById(application.getApplicationId()).orElse(null);
        // if(app != null) {
        //     return null;
        // }
        List<Application> applications = applicationRepo.findByJob(application.getJob());
        if(applications != null) {
            throw new AlreadyAppliedForJobException("Already applied for this job");
        }
        return applicationRepo.save(application);
    }
    @Override
    public List<Application> getAllApplications() {
        return applicationRepo.findAll();
    }

    @Override
    public Application getApplicationById(int id) {
        return applicationRepo.findById(id).orElse(null);
    }


    @Override
    public Application upadteApplication(int id, Application application) {
        Optional<Application> op = applicationRepo.findById(id);
        if(op.isPresent()) {
            Application app = op.get();
            app.setStatus(application.getStatus());
            app.setYearsOfExperience(application.getYearsOfExperience());
            app.setSkills(application.getSkills());
            app.setApplicationDate(application.getApplicationDate());
            app.setLocationPreference(application.getLocationPreference());
            // app.setJob(application.getJob());
            return applicationRepo.save(app);
        }
        return null;
    }

    @Override
    public boolean deleteApplication(int id) {
        Optional<Application> application = applicationRepo.findById(id);
        if(application.isPresent()) {
            applicationRepo.deleteById(id);
            return true;
        }
        return false;
    }

}

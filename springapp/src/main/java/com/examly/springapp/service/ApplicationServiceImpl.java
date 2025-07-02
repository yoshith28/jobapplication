package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Application;
import com.examly.springapp.repository.ApplicationRepo;
@Service
public class ApplicationServiceImpl implements ApplicationService {

    @Autowired
    ApplicationRepo applicationRepo;
    @Override
    public List<Application> getAllApllications() {
        return applicationRepo.findAll();
    }

    @Override
    public Application getApplicationById(int id) {
        return applicationRepo.findById(id).orElse(null);
    }

    @Override
    public Application saveApplication(Application application) {
        return applicationRepo.save(application);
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
            app.setJob(application.getJob());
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

package com.examly.springapp.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.annotation.Generated;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;

@Entity
public class Job {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private int jobId;
    private String title;
    private String description;
    private String company;
    private String location;

    @OneToMany(mappedBy = "job", cascade = CascadeType.ALL, orphanRemoval = true) 
    @JsonManagedReference
    List<Application> applications;

   
    public Job(int jobId, String title, String description, String company, String location,
            List<Application> applications) {
        this.jobId = jobId;
        this.title = title;
        this.description = description;
        this.company = company;
        this.location = location;
        this.applications = applications;
    }

    
    public Job(int jobId, String title, String description, String company, String location) {
        this.jobId = jobId;
        this.title = title;
        this.description = description;
        this.company = company;
        this.location = location;
    }


    public Job() {
    }
    public int getJobId() {
        return jobId;
    }
    public void setJobId(int jobId) {
        this.jobId = jobId;
    }
    public String getTitle() {
        return title;
    }
    public void setTitle(String title) {
        this.title = title;
    }
    public String getDescription() {
        return description;
    }
    public void setDescription(String description) {
        this.description = description;
    }
    public String getCompany() {
        return company;
    }
    public void setCompany(String company) {
        this.company = company;
    }
    public String getLocation() {
        return location;
    }
    public void setLocation(String location) {
        this.location = location;
    }
    @Override
    public String toString() {
        return "Job [jobId=" + jobId + ", title=" + title + ", description=" + description + ", company=" + company
                + ", location=" + location + ", applications=" + applications + "]";
    }
    public List<Application> getApplications() {
        return applications;
    }
    public void setApplications(List<Application> applications) {
        this.applications = applications;
    }

    
    

}

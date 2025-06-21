package com.examly.springapp.service;

import java.util.*;

import org.springframework.stereotype.Service;

import com.examly.springapp.model.Job;

@Service
public class JobService {
        List<Job> li = null;
        
        public JobService()
        {
            li = new ArrayList<>();
            li.add(new Job(1,"associate","training","lti","bhubaneshwar"));
            li.add(new Job(2,"specialist","thinking","mindtree","Mumbai"));
            li.add(new Job(3,"developer","development","ltimindtree","hyderabad"));

        }
        public List<Job> getJobs()
        {
            return li;
        }
}

package com.examly.springapp.service;

import java.util.*;

import org.springframework.stereotype.Service;

import com.examly.springapp.model.Job;

@Service
public class JobService {
        List<Job> li = null;
        
        public JobService()
        {
            li.add(new Job(1,"associate","training","lti","bhubaneshwar"));
            li.add(new Job(2,"specialist","training","lti","bhubaneshwar"));
            li.add(new Job(3,"","training","lti","bhubaneshwar"));

        }
}

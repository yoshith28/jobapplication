
package com.examly.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.examly.springapp.model.Application;
import com.examly.springapp.model.Job;
import com.examly.springapp.model.User;

@Repository
public interface ApplicationRepo extends JpaRepository<Application,Integer>{

    boolean existsByUserAndJob(User user, Job job);
    

}

// package com.examly.springapp.repository;

// import java.util.List;

// import org.springframework.data.jpa.repository.JpaRepository;
// import org.springframework.stereotype.Repository;

// import com.examly.springapp.model.Application;
// import com.examly.springapp.model.Job;

// @Repository
// public interface ApplicationRepo extends JpaRepository<Application, Integer> {
//     List<Application> findByJob(Job job);

//     List<Application> findByUser_UserId(Long userId);


// }

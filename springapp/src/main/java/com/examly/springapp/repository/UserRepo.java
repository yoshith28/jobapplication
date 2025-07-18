package com.examly.springapp.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.examly.springapp.model.User;

// import jakarta.jws.soap.SOAPBinding.Use;;

@Repository
public interface UserRepo extends JpaRepository<User, Integer> {
    
    Optional<User> findByUsername(String username);

}

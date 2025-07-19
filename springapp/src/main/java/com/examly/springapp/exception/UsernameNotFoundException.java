package com.examly.springapp.exception;

public class UsernameNotFoundException extends RuntimeException {
    UsernameNotFoundException(String message) {
        super(message);
    }

}

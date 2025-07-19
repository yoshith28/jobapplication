package com.examly.springapp.exception;

public class UserProfileNotFoundException extends RuntimeException {
    UserProfileNotFoundException(String msg) {
        super(msg);
    }

}

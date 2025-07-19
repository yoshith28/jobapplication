package com.examly.springapp.exception;

public class UserAlreadyExists extends RuntimeException {
    UserAlreadyExists(String msg) {
        super(msg);
    }

}

package com.examly.springapp.exception;

public class UserNotExists extends RuntimeException {
    UserNotExists(String msg) {
        super(msg);
    }

}

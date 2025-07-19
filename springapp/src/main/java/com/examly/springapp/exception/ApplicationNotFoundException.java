package com.examly.springapp.exception;

public class ApplicationNotFoundException extends RuntimeException {
    ApplicationNotFoundException(String msg) {
        super(msg);
    }

}

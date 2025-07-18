package com.examly.springapp.exception;

public class AlreadyAppliedForJobException extends RuntimeException {
    public AlreadyAppliedForJobException(String message) {
        super(message);
    }

}

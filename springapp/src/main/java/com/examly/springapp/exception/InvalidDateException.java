package com.examly.springapp.exception;

public class InvalidDateException extends RuntimeException {
    InvalidDateException(String msg) {
        super(msg);
    }

}

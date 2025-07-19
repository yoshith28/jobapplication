package com.examly.springapp.exception;

public class PasswordIncorrect extends RuntimeException {
    PasswordIncorrect(String msg) {
        super(msg);
    }

}

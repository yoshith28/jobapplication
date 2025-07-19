package com.examly.springapp.exception;

public class PhoneNumberInvalid extends RuntimeException {
    PhoneNumberInvalid(String msg) {
        super(msg);
    }

}

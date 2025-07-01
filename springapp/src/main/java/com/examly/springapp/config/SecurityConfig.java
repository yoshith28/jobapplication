package com.examly.springapp.config;

import java.beans.Customizer;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        return http
        .cors().disable()
        .csrf().disable()
        .authorizeHttpRequests().requestMatchers("/api/auth/register").permitAll()
        .and()
        .authorizeHttpRequests().requestMatchers("/api/user/login").authenticated()
        .and()
        .formLogin(org.springframework.security.config.Customizer.withDefaults())
        .httpBasic(h -> h.disable())
        .build();
    }

}

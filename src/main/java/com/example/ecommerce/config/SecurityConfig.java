package com.example.ecommerce.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

   @Bean
public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
    http
        .authorizeHttpRequests(authz -> authz
            .anyRequest().permitAll()  // 👈 Allows all requests
        )
        .csrf(csrf -> csrf.disable()) // 👈 Disable CSRF for now
        .httpBasic(httpBasic -> httpBasic.disable()) // 👈 Disable HTTP Basic auth

        .formLogin(form -> form.disable()); // 👈 Disable form login

    return http.build();
}


}

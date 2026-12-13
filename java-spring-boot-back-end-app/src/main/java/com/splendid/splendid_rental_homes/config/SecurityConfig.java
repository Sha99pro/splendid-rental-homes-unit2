package com.splendid.splendid_rental_homes.config;

import com.splendid.splendid_rental_homes.service.CustomerDetailsService;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;


@Configuration
public class SecurityConfig {

    // Create the password encoder.
    @Bean
    public BCryptPasswordEncoder bCryptPasswordEncoder() {
        return new BCryptPasswordEncoder();
    }

    // Connect our database user service to Spring Security.
    @Bean
    public AuthenticationProvider authenticationProvider(
            CustomerDetailsService customerDetailsService,
            BCryptPasswordEncoder passwordEncoder) {

        DaoAuthenticationProvider provider =
                new DaoAuthenticationProvider(customerDetailsService);

        // Tell Spring Security to use BCrypt to check passwords.
        provider.setPasswordEncoder(passwordEncoder);

        return provider;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
                .csrf(csrf -> csrf.disable())

                // Enable HTTP Basic Authentication.
                .httpBasic(org.springframework.security.config.Customizer.withDefaults())


                .authorizeHttpRequests(auth -> auth

                        // Anyone can register or log in.
                        .requestMatchers("/auth/register", "/auth/login").permitAll()

                        // Require authentication for this endpoint.
                        .requestMatchers("/auth/current-user").authenticated()

                        // Only landlords can add properties.
                        .requestMatchers(HttpMethod.POST, "/properties").hasRole("LANDLORD")

                        // Only landlords can update properties.
                        .requestMatchers(HttpMethod.PUT, "/properties/**").hasRole("LANDLORD")

                        // Only landlords can delete properties.
                        .requestMatchers(HttpMethod.DELETE, "/properties/**").hasRole("LANDLORD")

                        // Only landlords can add property images.
                        .requestMatchers(HttpMethod.POST, "/property-images").hasRole("LANDLORD")

                        // Only landlords can update property images.
                        .requestMatchers(HttpMethod.PUT, "/property-images/**").hasRole("LANDLORD")

                        // Only landlords can delete property images.
                        .requestMatchers(HttpMethod.DELETE, "/property-images/**").hasRole("LANDLORD")

                        // Keep existing project APIs working for now.
                        .anyRequest().permitAll()
                );

        return http.build();
    }

    // Make AuthenticationManager available to AuthController.
    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration configuration) throws Exception {

        return configuration.getAuthenticationManager();
    }
}
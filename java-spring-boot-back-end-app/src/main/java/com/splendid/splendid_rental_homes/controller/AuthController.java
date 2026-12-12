package com.splendid.splendid_rental_homes.controller;

import com.splendid.splendid_rental_homes.dto.UserRegistrationRequestDTO;
import com.splendid.splendid_rental_homes.dto.UserResponseDTO;
import com.splendid.splendid_rental_homes.model.User;
import com.splendid.splendid_rental_homes.repository.UserRepository;
import com.splendid.splendid_rental_homes.dto.UserLoginRequestDTO;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@RestController
@RequestMapping("/auth")
public class AuthController {

    // Connects this controller to the users table.
    private final UserRepository userRepository;

    // This encoder securely hashes passwords.
    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    // Constructor: Spring automatically provides UserRepository.
    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // This API registers a new tenant.
    @PostMapping("/register")
    public ResponseEntity<UserResponseDTO> registerUser(
            @RequestBody UserRegistrationRequestDTO request) {

        // Check whether this email is already registered.
        User existingUser = userRepository.findByEmail(request.getEmail());

        if (existingUser != null) {
            // Return an error if the email is already in use.
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }

        // Convert the plain-text password into a secure hash.
        String hashedPassword = passwordEncoder.encode(request.getPassword());

        // Create a new tenant account.
        User newUser = new User(
                request.getFirstName(),
                request.getLastName(),
                request.getEmail(),
                hashedPassword,
                request.getPhone(),
                "TENANT"
        );

        // Save the new tenant in the database.
        User savedUser = userRepository.save(newUser);

        // Return the user details without returning the password.
        UserResponseDTO response = UserResponseDTO.fromUser(savedUser);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }


    // This API allows an existing tenant to log in.
    @PostMapping("/login")
    public ResponseEntity<UserResponseDTO> loginUser(
            @RequestBody UserLoginRequestDTO request) {

        // Find the user using their email address.
        User user = userRepository.findByEmail(request.getEmail());

        // Check whether the email exists.
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        // Check whether the entered password matches the saved password.
        boolean passwordMatches = passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()
        );

        // Return an error if the password is incorrect.
        if (passwordMatches == false) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        // Return the user's details if login is successful.
        UserResponseDTO response = UserResponseDTO.fromUser(user);

        return ResponseEntity.ok(response);
    }

}


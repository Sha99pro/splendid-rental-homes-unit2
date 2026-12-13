package com.splendid.splendid_rental_homes.controller;

import com.splendid.splendid_rental_homes.dto.UserRegistrationRequestDTO;
import com.splendid.splendid_rental_homes.dto.UserResponseDTO;
import com.splendid.splendid_rental_homes.model.User;
import com.splendid.splendid_rental_homes.repository.UserRepository;
import com.splendid.splendid_rental_homes.dto.UserLoginRequestDTO;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.security.Principal;

@RestController
@RequestMapping("/auth")
public class AuthController {

    // Connects this controller to the users table.
    private final UserRepository userRepository;

    private final AuthenticationManager authenticationManager;

    // This encoder securely hashes passwords.
    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    // Constructor: Spring automatically provides UserRepository.
    public AuthController(UserRepository userRepository, AuthenticationManager authenticationManager) {
        this.userRepository = userRepository;
        this.authenticationManager = authenticationManager;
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
                request.getRole()
        );

        // Check whether the selected role is valid.
        if (!"TENANT".equals(request.getRole()) &&
                !"LANDLORD".equals(request.getRole())) {
            return ResponseEntity.badRequest().build();
        }

        // Save the new tenant in the database.
        User savedUser = userRepository.save(newUser);

        // Return the user details without returning the password.
        UserResponseDTO response = UserResponseDTO.fromUser(savedUser);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }


    // This API allows an existing user to log in.
    @PostMapping("/login")
    public ResponseEntity<UserResponseDTO> loginUser(
            @RequestBody UserLoginRequestDTO request) {

        // Ask Spring Security to verify the email and password.
        Authentication authentication =
                authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(
                                request.getEmail(),
                                request.getPassword()
                        )
                );

        // Find the user details after successful authentication.
        User user = userRepository.findByEmail(authentication.getName());

        // Return the user's details without the password.
        UserResponseDTO response = UserResponseDTO.fromUser(user);

        return ResponseEntity.ok(response);
    }

    // Returns details of the currently authenticated user.
    @GetMapping("/current-user")
    public ResponseEntity<UserResponseDTO> getCurrentUser(Principal principal) {

        // Get the authenticated user's email.
        String email = principal.getName();

        // Find that user in the database.
        User user = userRepository.findByEmail(email);

        // Return the user details without the password.
        return ResponseEntity.ok(UserResponseDTO.fromUser(user));
    }
}


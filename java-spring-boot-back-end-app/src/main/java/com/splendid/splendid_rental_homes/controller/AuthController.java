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

/**
 * REST API controller handling user onboarding, credential authentication, and
 * active session profile retrieval for Splendid Rental Homes accounts.
 *
 * <p>Supports two platform account roles—{@code TENANT} (prospective/active renters)
 * and {@code LANDLORD} (property owners)—while ensuring credentials are hashed at rest
 * and never returned in API responses.</p>
 */
@RestController
@RequestMapping("/auth")
public class AuthController {

    // Repository for looking up and persisting platform user accounts.
    private final UserRepository userRepository;

    // Spring Security manager responsible for verifying login credentials.
    private final AuthenticationManager authenticationManager;

    // BCrypt encoder used to one-way hash passwords before storing user accounts.
    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public AuthController(UserRepository userRepository, AuthenticationManager authenticationManager) {
        this.userRepository = userRepository;
        this.authenticationManager = authenticationManager;
    }

    /**
     * Registers a new user account as either a {@code TENANT} or {@code LANDLORD}.
     *
     * <p>Business rules: Email addresses must be unique across the platform (returning
     * HTTP 409 Conflict if already registered), only {@code TENANT} and {@code LANDLORD}
     * roles are permitted (returning HTTP 400 Bad Request otherwise), and raw passwords
     * are hashed with BCrypt prior to persistence.</p>
     *
     * @param request registration payload containing personal info, credentials, and desired role
     * @return HTTP 201 Created with sanitized user profile data, or an error status if invalid/duplicate
     */
    @PostMapping("/register")
    public ResponseEntity<UserResponseDTO> registerUser(
            @RequestBody UserRegistrationRequestDTO request) {

        // Enforce email uniqueness so duplicate accounts are not created for the same address.
        User existingUser = userRepository.findByEmail(request.getEmail());

        if (existingUser != null) {
            // Reject duplicate registration attempts with HTTP 409 Conflict.
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }

        // Hash the user's plain-text password before saving so raw credentials are never stored.
        String hashedPassword = passwordEncoder.encode(request.getPassword());

        // Assemble the new account entity with the requested platform role.
        User newUser = new User(
                request.getFirstName(),
                request.getLastName(),
                request.getEmail(),
                hashedPassword,
                request.getPhone(),
                request.getRole()
        );

        // Restrict self-service registration to valid rental platform roles.
        if (!"TENANT".equals(request.getRole()) &&
                !"LANDLORD".equals(request.getRole())) {
            return ResponseEntity.badRequest().build();
        }

        // Persist the new user account to the database.
        User savedUser = userRepository.save(newUser);

        // Map to a response DTO that excludes sensitive credential fields.
        UserResponseDTO response = UserResponseDTO.fromUser(savedUser);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * Authenticates an existing user using email and password credentials.
     *
     * <p>Delegates credential verification to Spring Security's {@link AuthenticationManager}
     * and returns the authenticated user's sanitized profile details upon success.</p>
     *
     * @param request login credentials (email and plain-text password)
     * @return HTTP 200 OK with the authenticated user's profile DTO
     */
    @PostMapping("/login")
    public ResponseEntity<UserResponseDTO> loginUser(
            @RequestBody UserLoginRequestDTO request) {

        // Verify submitted email and password against stored user credentials.
        Authentication authentication =
                authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(
                                request.getEmail(),
                                request.getPassword()
                        )
                );

        // Load the full account record using the verified principal name.
        User user = userRepository.findByEmail(authentication.getName());

        // Return sanitized account details without exposing password hashes.
        UserResponseDTO response = UserResponseDTO.fromUser(user);

        return ResponseEntity.ok(response);
    }

    /**
     * Retrieves profile details for the currently authenticated user session.
     *
     * @param principal security principal representing the logged-in user
     * @return HTTP 200 OK with the current user's sanitized profile DTO
     */
    @GetMapping("/current-user")
    public ResponseEntity<UserResponseDTO> getCurrentUser(Principal principal) {

        // Extract the authenticated user's email from the active security principal.
        String email = principal.getName();

        // Look up the corresponding user record in the database.
        User user = userRepository.findByEmail(email);

        // Return sanitized user profile data without sensitive credentials.
        return ResponseEntity.ok(UserResponseDTO.fromUser(user));
    }
}
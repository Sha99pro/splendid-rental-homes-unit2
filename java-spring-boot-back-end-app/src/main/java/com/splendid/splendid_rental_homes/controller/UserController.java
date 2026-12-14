package com.splendid.splendid_rental_homes.controller;

import com.splendid.splendid_rental_homes.dto.UserResponseDTO;
import com.splendid.splendid_rental_homes.model.User;
import com.splendid.splendid_rental_homes.repository.UserRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST API controller providing CRUD operations over platform user accounts
 * (landlords and tenants) for Splendid Rental Homes.
 *
 * <p>Always returns {@link UserResponseDTO} objects rather than raw {@link User} entities
 * so sensitive account fields such as password hashes are not exposed in responses.</p>
 */
@RestController
@RequestMapping("/users")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    /**
     * Retrieves all registered user accounts in the system.
     *
     * @return list of sanitized user profile DTOs
     */
    @GetMapping
    public List<UserResponseDTO> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(UserResponseDTO::fromUser)
                .toList();
    }

    /**
     * Retrieves profile information for a single user by their unique identifier.
     *
     * @param id unique identifier of the user account
     * @return matching user DTO, or {@code null} when no user exists with {@code id}
     */
    @GetMapping("/{id}")
    public UserResponseDTO getUserById(@PathVariable int id) {
        User user = userRepository.findById(id).orElse(null);

        if (user == null) {
            return null;
        }

        return UserResponseDTO.fromUser(user);
    }

    /**
     * Creates a new user account record directly in the user directory.
     *
     * @param user user entity details to persist
     * @return sanitized DTO representation of the saved user account
     */
    @PostMapping
    public UserResponseDTO addUser(@RequestBody User user) {
        User savedUser = userRepository.save(user);
        return UserResponseDTO.fromUser(savedUser);
    }

    /**
     * Updates profile attributes, contact details, credentials, or role assignment
     * for an existing user account.
     *
     * @param id          unique identifier of the user account being updated
     * @param updatedUser payload carrying updated user attributes
     * @return updated user DTO, or {@code null} if no user exists with {@code id}
     */
    @PutMapping("/{id}")
    public UserResponseDTO updateUser(@PathVariable int id, @RequestBody User updatedUser) {
        User existingUser = userRepository.findById(id).orElse(null);
        if (existingUser == null) {
            return null;
        }

        // Update personal identity and contact details.
        existingUser.setFirstName(updatedUser.getFirstName());
        existingUser.setLastName(updatedUser.getLastName());
        existingUser.setEmail(updatedUser.getEmail());
        existingUser.setPhone(updatedUser.getPhone());

        // Update authentication credential and platform role (e.g., TENANT or LANDLORD).
        existingUser.setPassword(updatedUser.getPassword());
        existingUser.setRole(updatedUser.getRole());

        User savedUser = userRepository.save(existingUser);
        return UserResponseDTO.fromUser(savedUser);
    }

    /**
     * Deletes a user account record by its unique identifier.
     *
     * @param id unique identifier of the user account to remove
     */
    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable int id) {
        userRepository.deleteById(id);
    }
}
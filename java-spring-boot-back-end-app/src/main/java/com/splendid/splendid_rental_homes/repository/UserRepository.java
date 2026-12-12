package com.splendid.splendid_rental_homes.repository;

import com.splendid.splendid_rental_homes.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

// This interface communicates with the users table in the database.
public interface UserRepository  extends JpaRepository<User, Integer> {

    // Find a user using their email address
    User findByEmail(String email);
}

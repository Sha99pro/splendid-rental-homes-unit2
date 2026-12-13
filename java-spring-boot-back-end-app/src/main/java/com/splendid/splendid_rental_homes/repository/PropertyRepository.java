
package com.splendid.splendid_rental_homes.repository;

import com.splendid.splendid_rental_homes.model.Property;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface PropertyRepository extends JpaRepository<Property, Integer> {

    // Find a property and load its landlord from the database.
    @Query("SELECT p FROM Property p JOIN FETCH p.landlord WHERE p.id = :id")
    Property findPropertyWithLandlord(@Param("id") int id);
}

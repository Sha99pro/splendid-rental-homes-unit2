package com.splendid.splendid_rental_homes.repository;

import com.splendid.splendid_rental_homes.model.PropertyImage;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PropertyImageRepository extends JpaRepository<PropertyImage, Integer> {

    List<PropertyImage> findByPropertyId(int propertyId);
}

package com.splendid.splendid_rental_homes.controller;

import com.splendid.splendid_rental_homes.model.Property;
import com.splendid.splendid_rental_homes.dto.PropertyImageRequest;
import com.splendid.splendid_rental_homes.model.PropertyImage;
import com.splendid.splendid_rental_homes.repository.PropertyImageRepository;
import com.splendid.splendid_rental_homes.repository.PropertyRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/property-images")
public class PropertyImageController {
    private final PropertyImageRepository propertyImageRepository;
    private final PropertyRepository propertyRepository;

    public PropertyImageController(PropertyImageRepository propertyImageRepository, PropertyRepository propertyRepository) {
        this.propertyImageRepository = propertyImageRepository;
        this.propertyRepository = propertyRepository;
    }

    @PostMapping
    public PropertyImage addPropertyImage(@RequestBody PropertyImageRequest request) {
        Property property =  propertyRepository.findById(request.getPropertyId()).orElseThrow(() -> new RuntimeException("Property not found"));

        PropertyImage propertyImage = new PropertyImage();
        propertyImage.setProperty(property);
        propertyImage.setImageUrl(request.getImageUrl());

        return propertyImageRepository.save(propertyImage);
    }

    @GetMapping("/property/{propertyId}")
    public List<PropertyImage> getPropertyImages(@PathVariable int propertyId) {
        return propertyImageRepository.findByPropertyId(propertyId);
    }

    @GetMapping("/{id}")
    public PropertyImage getPropertyImageById(@PathVariable int id) {
        return propertyImageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Property image not found"));
    }

    @PutMapping("/{id}")
    public PropertyImage updatePropertyImage(@PathVariable int id, @RequestBody PropertyImageRequest request) {
        PropertyImage existingPropertyImage = propertyImageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Property image not found"));

        Property property = propertyRepository.findById(request.getPropertyId())
                .orElseThrow(() -> new RuntimeException("Property not found"));

        existingPropertyImage.setProperty(property);
        existingPropertyImage.setImageUrl(request.getImageUrl());

        return propertyImageRepository.save(existingPropertyImage);
    }

    @DeleteMapping("/{id}")
    public void deletePropertyImage(@PathVariable int id) {
        PropertyImage propertyImage = propertyImageRepository.findById(id).orElseThrow(() -> new RuntimeException("Property image not found"));
        propertyImageRepository.delete(propertyImage);
    }


}

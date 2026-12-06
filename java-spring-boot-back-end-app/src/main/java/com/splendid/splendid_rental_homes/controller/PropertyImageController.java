package com.splendid.splendid_rental_homes.controller;

import com.splendid.splendid_rental_homes.dto.PropertyImageResponseDTO;
import com.splendid.splendid_rental_homes.model.Property;
import com.splendid.splendid_rental_homes.dto.PropertyImageRequest;
import com.splendid.splendid_rental_homes.model.PropertyImage;
import com.splendid.splendid_rental_homes.repository.PropertyImageRepository;
import com.splendid.splendid_rental_homes.repository.PropertyRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = {"http://localhost:5173",  "http://localhost:5174"})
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
    public PropertyImageResponseDTO addPropertyImage(@RequestBody PropertyImageRequest request) {
        Property property =  propertyRepository.findById(request.getPropertyId()).orElseThrow(() -> new RuntimeException("Property not found"));

        PropertyImage propertyImage = new PropertyImage();
        propertyImage.setProperty(property);
        propertyImage.setImageUrl(request.getImageUrl());

        PropertyImage savedImage = propertyImageRepository.save(propertyImage);
        return PropertyImageResponseDTO.fromPropertyImage(savedImage);
    }

    @GetMapping
    public List<PropertyImageResponseDTO> getAllPropertyImages() {
        return propertyImageRepository.findAll().stream()
                .map(PropertyImageResponseDTO::fromPropertyImage)
                .toList();
    }

    @GetMapping("/property/{propertyId}")
    public List<PropertyImageResponseDTO> getPropertyImages(@PathVariable int propertyId) {
        return propertyImageRepository.findByPropertyId(propertyId).stream()
                .map(PropertyImageResponseDTO::fromPropertyImage)
                .toList();
    }

    @GetMapping("/{id}")
    public PropertyImageResponseDTO getPropertyImageById(@PathVariable int id) {
        PropertyImage propertyImage = propertyImageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Property image not found"));

        return PropertyImageResponseDTO.fromPropertyImage(propertyImage);
    }

    @PutMapping("/{id}")
    public PropertyImageResponseDTO updatePropertyImage(@PathVariable int id, @RequestBody PropertyImageRequest request) {
        PropertyImage existingPropertyImage = propertyImageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Property image not found"));

        Property property = propertyRepository.findById(request.getPropertyId())
                .orElseThrow(() -> new RuntimeException("Property not found"));

        existingPropertyImage.setProperty(property);
        existingPropertyImage.setImageUrl(request.getImageUrl());

        PropertyImage updatedImage = propertyImageRepository.save(existingPropertyImage);

        return PropertyImageResponseDTO.fromPropertyImage(updatedImage);
    }

    @DeleteMapping("/{id}")
    public void deletePropertyImage(@PathVariable int id) {
        PropertyImage propertyImage = propertyImageRepository.findById(id).orElseThrow(() -> new RuntimeException("Property image not found"));
        propertyImageRepository.delete(propertyImage);
    }


}

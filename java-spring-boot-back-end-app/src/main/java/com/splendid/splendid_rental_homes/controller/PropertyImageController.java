package com.splendid.splendid_rental_homes.controller;

import com.splendid.splendid_rental_homes.dto.PropertyImageResponseDTO;
import com.splendid.splendid_rental_homes.dto.PropertyImageRequest;
import com.splendid.splendid_rental_homes.model.Property;
import com.splendid.splendid_rental_homes.model.PropertyImage;
import com.splendid.splendid_rental_homes.model.User;
import com.splendid.splendid_rental_homes.repository.PropertyImageRepository;
import com.splendid.splendid_rental_homes.repository.PropertyRepository;
import com.splendid.splendid_rental_homes.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;
import java.util.List;

@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174"})
@RestController
@RequestMapping("/property-images")
public class PropertyImageController {

    private final PropertyImageRepository propertyImageRepository;
    private final PropertyRepository propertyRepository;
    private final UserRepository userRepository;

    public PropertyImageController(
            PropertyImageRepository propertyImageRepository,
            PropertyRepository propertyRepository,
            UserRepository userRepository) {

        this.propertyImageRepository = propertyImageRepository;
        this.propertyRepository = propertyRepository;
        this.userRepository = userRepository;
    }

    // Find the currently logged-in landlord.
    private User getLoggedInLandlord(Principal principal) {

        User landlord = userRepository.findByEmail(principal.getName());

        if (landlord == null || !"LANDLORD".equalsIgnoreCase(landlord.getRole())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Only landlords can manage property images."
            );
        }

        return landlord;
    }

    // Check whether the landlord owns the property.
    private void checkPropertyOwnership(Property property, User landlord) {

        if (property.getLandlord().getId() != landlord.getId()) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You are not allowed to manage images for this property."
            );
        }
    }

    // Add an image only if the logged-in landlord owns the property.
    @PostMapping
    public PropertyImageResponseDTO addPropertyImage(
            @RequestBody PropertyImageRequest request,
            Principal principal) {

        User landlord = getLoggedInLandlord(principal);

        Property property = propertyRepository.findPropertyWithLandlord(
                request.getPropertyId()
        );

        if (property == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Property not found.");
        }

        checkPropertyOwnership(property, landlord);

        PropertyImage propertyImage = new PropertyImage();
        propertyImage.setProperty(property);
        propertyImage.setImageUrl(request.getImageUrl());

        PropertyImage savedImage = propertyImageRepository.save(propertyImage);

        return PropertyImageResponseDTO.fromPropertyImage(savedImage);
    }

    // Anyone can view all property images.
    @GetMapping
    public List<PropertyImageResponseDTO> getAllPropertyImages() {
        return propertyImageRepository.findAll().stream()
                .map(PropertyImageResponseDTO::fromPropertyImage)
                .toList();
    }

    // Anyone can view images for a property.
    @GetMapping("/property/{propertyId}")
    public List<PropertyImageResponseDTO> getPropertyImages(
            @PathVariable int propertyId) {

        return propertyImageRepository.findByPropertyId(propertyId).stream()
                .map(PropertyImageResponseDTO::fromPropertyImage)
                .toList();
    }

    // Anyone can view one property image.
    @GetMapping("/{id}")
    public PropertyImageResponseDTO getPropertyImageById(@PathVariable int id) {

        PropertyImage propertyImage = propertyImageRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Property image not found."
                ));

        return PropertyImageResponseDTO.fromPropertyImage(propertyImage);
    }

    // Only the owning landlord can update an image.
    @PutMapping("/{id}")
    public PropertyImageResponseDTO updatePropertyImage(
            @PathVariable int id,
            @RequestBody PropertyImageRequest request,
            Principal principal) {

        User landlord = getLoggedInLandlord(principal);

        PropertyImage existingImage = propertyImageRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Property image not found."
                ));

        // Check ownership of the image's current property.
        Property existingProperty = propertyRepository.findPropertyWithLandlord(
                existingImage.getProperty().getId()
        );

        checkPropertyOwnership(existingProperty, landlord);

        // Check ownership of the new property, too.
        Property newProperty = propertyRepository.findPropertyWithLandlord(
                request.getPropertyId()
        );

        if (newProperty == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Property not found.");
        }

        checkPropertyOwnership(newProperty, landlord);

        existingImage.setProperty(newProperty);
        existingImage.setImageUrl(request.getImageUrl());

        PropertyImage updatedImage = propertyImageRepository.save(existingImage);

        return PropertyImageResponseDTO.fromPropertyImage(updatedImage);
    }

    // Only the owning landlord can delete an image.
    @DeleteMapping("/{id}")
    public void deletePropertyImage(@PathVariable int id, Principal principal) {

        User landlord = getLoggedInLandlord(principal);

        PropertyImage propertyImage = propertyImageRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Property image not found."
                ));

        Property property = propertyRepository.findPropertyWithLandlord(
                propertyImage.getProperty().getId()
        );

        checkPropertyOwnership(property, landlord);

        propertyImageRepository.delete(propertyImage);
    }
}

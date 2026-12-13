
package com.splendid.splendid_rental_homes.controller;

import com.splendid.splendid_rental_homes.dto.PropertyImageResponseDTO;
import com.splendid.splendid_rental_homes.model.Property;
import com.splendid.splendid_rental_homes.model.PropertyImage;
import com.splendid.splendid_rental_homes.model.User;
import com.splendid.splendid_rental_homes.repository.PropertyImageRepository;
import com.splendid.splendid_rental_homes.repository.PropertyRepository;
import com.splendid.splendid_rental_homes.repository.UserRepository;

import org.springframework.http.MediaTypeFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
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

    // Upload a new image file.
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public PropertyImageResponseDTO addPropertyImage(
            @RequestParam int propertyId,
            @RequestParam("image") MultipartFile image,
            Principal principal) {

        User landlord = getLoggedInLandlord(principal);

        Property property = propertyRepository.findPropertyWithLandlord(propertyId);

        if (property == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Property not found."
            );
        }

        checkPropertyOwnership(property, landlord);

        if (image.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Please select an image."
            );
        }

        try {
            PropertyImage propertyImage = new PropertyImage(
                    image.getOriginalFilename(),
                    image.getBytes(),
                    property
            );

            PropertyImage savedImage = propertyImageRepository.save(propertyImage);

            return PropertyImageResponseDTO.fromPropertyImage(savedImage);

        } catch (IOException e) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Could not read the uploaded image."
            );
        }
    }

    // Anyone can view all property images.
    @GetMapping
    public List<PropertyImageResponseDTO> getAllPropertyImages() {
        return propertyImageRepository.findAll().stream()
                .map(PropertyImageResponseDTO::fromPropertyImage)
                .toList();
    }

    // Anyone can view images for one property.
    @GetMapping("/property/{propertyId}")
    public List<PropertyImageResponseDTO> getPropertyImages(
            @PathVariable int propertyId) {

        return propertyImageRepository.findByPropertyId(propertyId).stream()
                .map(PropertyImageResponseDTO::fromPropertyImage)
                .toList();
    }

    // Display the actual image file stored in the database.
    @GetMapping("/{id}/file")
    public ResponseEntity<byte[]> getPropertyImageFile(@PathVariable int id) {

        PropertyImage propertyImage = propertyImageRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Property image not found."
                ));

        MediaType contentType = MediaTypeFactory
                .getMediaType(propertyImage.getImageName())
                .orElse(MediaType.APPLICATION_OCTET_STREAM);

        return ResponseEntity.ok()
                .contentType(contentType)
                .body(propertyImage.getImageData());
    }

    // Anyone can view one image's details.
    @GetMapping("/{id}")
    public PropertyImageResponseDTO getPropertyImageById(@PathVariable int id) {

        PropertyImage propertyImage = propertyImageRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Property image not found."
                ));

        return PropertyImageResponseDTO.fromPropertyImage(propertyImage);
    }

    // Update an existing image with a new file.
    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public PropertyImageResponseDTO updatePropertyImage(
            @PathVariable int id,
            @RequestParam int propertyId,
            @RequestParam("image") MultipartFile image,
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

        // Check ownership of the new property.
        Property newProperty = propertyRepository.findPropertyWithLandlord(propertyId);

        if (newProperty == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Property not found."
            );
        }

        checkPropertyOwnership(newProperty, landlord);

        if (image.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Please select an image."
            );
        }

        try {
            existingImage.setProperty(newProperty);
            existingImage.setImageName(image.getOriginalFilename());
            existingImage.setImageData(image.getBytes());

            // Clear the old URL because this image is now a file.
            existingImage.setImageUrl(null);

            PropertyImage updatedImage = propertyImageRepository.save(existingImage);

            return PropertyImageResponseDTO.fromPropertyImage(updatedImage);

        } catch (IOException e) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Could not read the uploaded image."
            );
        }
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

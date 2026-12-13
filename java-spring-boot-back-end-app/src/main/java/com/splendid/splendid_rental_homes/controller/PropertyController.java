package com.splendid.splendid_rental_homes.controller;
import com.splendid.splendid_rental_homes.dto.PropertyResponseDTO;
import com.splendid.splendid_rental_homes.model.User;
import com.splendid.splendid_rental_homes.repository.UserRepository;
import com.splendid.splendid_rental_homes.model.Property;
import com.splendid.splendid_rental_homes.repository.PropertyRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;
import java.util.List;

@CrossOrigin(origins = {"http://localhost:5173",  "http://localhost:5174"})
@RestController
@RequestMapping("/properties")
public class PropertyController {

    private final PropertyRepository propertyRepository;
    private final UserRepository userRepository;

    public PropertyController(PropertyRepository propertyRepository, UserRepository userRepository) {
        this.propertyRepository = propertyRepository;
        this.userRepository = userRepository;
    }

    @GetMapping
    public List<PropertyResponseDTO> getAllProperties() {
        return propertyRepository.findAll().stream()
                .map(PropertyResponseDTO::fromProperty)
                .toList();
    }

    @GetMapping("/{id}")
    public PropertyResponseDTO getPropertyById(@PathVariable int id) {
        Property property = propertyRepository.findById(id).orElse(null);
        if (property == null) {
            return null;
        }
        return PropertyResponseDTO.fromProperty(property);
    }

    @PostMapping
    public PropertyResponseDTO addProperty(
            @RequestBody Property property,
            Principal principal) {

        // Get the email of the currently logged-in landlord.
        String email = principal.getName();

        // Find that landlord in the database.
        User landlord = userRepository.findByEmail(email);

        // Connect the property to the logged-in landlord.
        property.setLandlord(landlord);

        // Save the property in the database.
        Property savedProperty = propertyRepository.save(property);

        return PropertyResponseDTO.fromProperty(savedProperty);
    }

    @PutMapping("/{id}")
    public PropertyResponseDTO updateProperty(
            @PathVariable int id,
            @RequestBody Property updatedProperty,
            Principal principal) {

        Property existingProperty = propertyRepository.findPropertyWithLandlord(id);

        if (existingProperty == null) {
            return null;
        }

        // Find the currently logged-in landlord.
        String email = principal.getName();
        User loggedInLandlord = userRepository.findByEmail(email);

       // Check whether this property belongs to the logged-in landlord.
        if (existingProperty.getLandlord().getId() != loggedInLandlord.getId()) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You are not allowed to edit this property."
            );
        }

        // Update basic property details
        existingProperty.setTitle(updatedProperty.getTitle());
        existingProperty.setAddress(updatedProperty.getAddress());
        existingProperty.setCity(updatedProperty.getCity());
        existingProperty.setState(updatedProperty.getState());
        existingProperty.setZipCode(updatedProperty.getZipCode());
        existingProperty.setPropertyType(updatedProperty.getPropertyType());

        // Update property size
        existingProperty.setSquareFeet(updatedProperty.getSquareFeet());
        existingProperty.setBedrooms(updatedProperty.getBedrooms());
        existingProperty.setBathrooms(updatedProperty.getBathrooms());

        // Update rental details
        existingProperty.setRent(updatedProperty.getRent());
        existingProperty.setSecurityDeposit(updatedProperty.getSecurityDeposit());
        existingProperty.setApplicationFee(updatedProperty.getApplicationFee());
        existingProperty.setLeaseTerm(updatedProperty.getLeaseTerm());

        // Update additional details
        existingProperty.setAmenities(updatedProperty.getAmenities());
        existingProperty.setDescription(updatedProperty.getDescription());
        existingProperty.setAvailable(updatedProperty.isAvailable());

        // Update property contact information
        existingProperty.setContactName(updatedProperty.getContactName());
        existingProperty.setContactEmail(updatedProperty.getContactEmail());
        existingProperty.setContactPhone(updatedProperty.getContactPhone());

        Property updatedSavedProperty = propertyRepository.save(existingProperty);

        return PropertyResponseDTO.fromProperty(updatedSavedProperty);
    }



    @DeleteMapping("/{id}")
    public void deleteProperty(@PathVariable int id, Principal principal) {

        // Find the property and its landlord.
        Property property = propertyRepository.findPropertyWithLandlord(id);

        if (property == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Property not found."
            );
        }

        // Find the currently logged-in landlord.
        String email = principal.getName();
        User loggedInLandlord = userRepository.findByEmail(email);

        // Check whether this landlord owns the property.
        if (property.getLandlord().getId() != loggedInLandlord.getId()) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You are not allowed to delete this property."
            );
        }

        // Delete the property only if the landlord owns it.
        propertyRepository.deleteById(id);
    }

}

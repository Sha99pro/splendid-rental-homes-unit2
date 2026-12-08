package com.splendid.splendid_rental_homes.controller;
import com.splendid.splendid_rental_homes.dto.PropertyResponseDTO;
import com.splendid.splendid_rental_homes.model.User;
import com.splendid.splendid_rental_homes.repository.UserRepository;
import com.splendid.splendid_rental_homes.model.Property;
import com.splendid.splendid_rental_homes.repository.PropertyRepository;
import org.springframework.web.bind.annotation.*;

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
    public PropertyResponseDTO addProperty(@RequestBody Property property) {
        User landlord = userRepository.findById(property.getLandlord().getId()).orElse(null);
        if (landlord == null) {
            return null;
        }
        property.setLandlord(landlord);

        Property savedProperty = propertyRepository.save(property);
        return PropertyResponseDTO.fromProperty(savedProperty);

    }

    @PutMapping("/{id}")
    public PropertyResponseDTO updateProperty(
            @PathVariable int id,
            @RequestBody Property updatedProperty) {

        Property existingProperty = propertyRepository.findById(id).orElse(null);

        if (existingProperty == null) {
            return null;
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

        // Keep the property connected to its landlord
        User landlord = userRepository.findById(
                updatedProperty.getLandlord().getId()
        ).orElse(null);

        if (landlord == null) {
            return null;
        }

        existingProperty.setLandlord(landlord);

        Property updatedSavedProperty = propertyRepository.save(existingProperty);

        return PropertyResponseDTO.fromProperty(updatedSavedProperty);
    }


    @DeleteMapping("/{id}")
    public void deleteProperty(@PathVariable int id) {
        propertyRepository.deleteById(id);
    }
}

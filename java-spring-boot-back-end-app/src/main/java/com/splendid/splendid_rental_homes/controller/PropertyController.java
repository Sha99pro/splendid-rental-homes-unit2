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

/**
 * REST API controller managing rental property listings and landlord ownership rules
 * for the Splendid Rental Homes platform.
 *
 * <p>Supports public browsing of available/listed homes as well as authenticated landlord
 * operations to publish, update, and remove their own listings. Allows cross-origin
 * requests from local frontend development servers on ports 5173 and 5174.</p>
 */
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174"})
@RestController
@RequestMapping("/properties")
public class PropertyController {

    private final PropertyRepository propertyRepository;
    private final UserRepository userRepository;

    public PropertyController(PropertyRepository propertyRepository, UserRepository userRepository) {
        this.propertyRepository = propertyRepository;
        this.userRepository = userRepository;
    }

    /**
     * Retrieves all property listings in the catalog for prospective tenants and visitors.
     *
     * @return list of property summary DTOs safe for external API consumption
     */
    @GetMapping
    public List<PropertyResponseDTO> getAllProperties() {
        return propertyRepository.findAll().stream()
                .map(PropertyResponseDTO::fromProperty)
                .toList();
    }

    /**
     * Retrieves detailed listing information for a single rental property by its identifier.
     *
     * @param id unique identifier of the rental property
     * @return matching property DTO, or {@code null} when no listing exists with that ID
     */
    @GetMapping("/{id}")
    public PropertyResponseDTO getPropertyById(@PathVariable int id) {
        Property property = propertyRepository.findById(id).orElse(null);
        if (property == null) {
            return null;
        }
        return PropertyResponseDTO.fromProperty(property);
    }

    /**
     * Publishes a new rental property listing owned by the currently authenticated landlord.
     *
     * <p>Business rule: Listing ownership is always derived from the authenticated caller's
     * principal rather than trusting client-supplied owner fields, ensuring every new
     * listing is tied to a real landlord account.</p>
     *
     * @param property  new listing details submitted by the landlord
     * @param principal authenticated session/token principal identifying the landlord
     * @return DTO representation of the persisted property listing
     */
    @PostMapping
    public PropertyResponseDTO addProperty(
            @RequestBody Property property,
            Principal principal) {

        // Resolve the authenticated user's email from the security context.
        String email = principal.getName();

        // Look up the landlord account so the new listing is attributed to a valid user.
        User landlord = userRepository.findByEmail(email);

        // Enforce listing ownership by binding the property to the authenticated landlord.
        property.setLandlord(landlord);

        // Persist the new rental listing to the catalog.
        Property savedProperty = propertyRepository.save(property);

        return PropertyResponseDTO.fromProperty(savedProperty);
    }

    /**
     * Updates an existing rental property listing if—and only if—the authenticated user
     * is the landlord who owns the property.
     *
     * <p>Business rule: Landlords may revise listing terms, pricing, availability, and
     * contact details for their own properties, but modifying another landlord's property
     * is rejected with HTTP 403 Forbidden.</p>
     *
     * @param id              unique identifier of the property being updated
     * @param updatedProperty payload containing revised listing attributes
     * @param principal       authenticated principal of the user attempting the update
     * @return updated property DTO, or {@code null} if the target property does not exist
     * @throws ResponseStatusException with {@link HttpStatus#FORBIDDEN} if the caller does
     *                                 not own the property
     */
    @PutMapping("/{id}")
    public PropertyResponseDTO updateProperty(
            @PathVariable int id,
            @RequestBody Property updatedProperty,
            Principal principal) {

        // Load the listing together with its landlord so ownership can be verified.
        Property existingProperty = propertyRepository.findPropertyWithLandlord(id);

        if (existingProperty == null) {
            return null;
        }

        // Identify the authenticated user requesting the listing change.
        String email = principal.getName();
        User loggedInLandlord = userRepository.findByEmail(email);

        // Guard against unauthorized edits on properties owned by other landlords.
        if (existingProperty.getLandlord().getId() != loggedInLandlord.getId()) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You are not allowed to edit this property."
            );
        }

        // Apply updated location and property classification details.
        existingProperty.setTitle(updatedProperty.getTitle());
        existingProperty.setAddress(updatedProperty.getAddress());
        existingProperty.setCity(updatedProperty.getCity());
        existingProperty.setState(updatedProperty.getState());
        existingProperty.setZipCode(updatedProperty.getZipCode());
        existingProperty.setPropertyType(updatedProperty.getPropertyType());

        // Apply updated physical dimensions and layout counts.
        existingProperty.setSquareFeet(updatedProperty.getSquareFeet());
        existingProperty.setBedrooms(updatedProperty.getBedrooms());
        existingProperty.setBathrooms(updatedProperty.getBathrooms());

        // Apply updated financial terms (monthly rent, deposits, fees) and lease duration.
        existingProperty.setRent(updatedProperty.getRent());
        existingProperty.setSecurityDeposit(updatedProperty.getSecurityDeposit());
        existingProperty.setApplicationFee(updatedProperty.getApplicationFee());
        existingProperty.setLeaseTerm(updatedProperty.getLeaseTerm());

        // Apply updated descriptive content, amenities, and rental availability status.
        existingProperty.setAmenities(updatedProperty.getAmenities());
        existingProperty.setDescription(updatedProperty.getDescription());
        existingProperty.setAvailable(updatedProperty.isAvailable());

        // Apply updated leasing/inquiry contact details.
        existingProperty.setContactName(updatedProperty.getContactName());
        existingProperty.setContactEmail(updatedProperty.getContactEmail());
        existingProperty.setContactPhone(updatedProperty.getContactPhone());

        // Save the modified listing back to the catalog.
        Property updatedSavedProperty = propertyRepository.save(existingProperty);

        return PropertyResponseDTO.fromProperty(updatedSavedProperty);
    }

    /**
     * Removes a rental property listing from the platform when requested by its owning landlord.
     *
     * <p>Business rules: Missing listings return HTTP 404 Not Found; attempting to delete
     * a listing owned by another landlord returns HTTP 403 Forbidden.</p>
     *
     * @param id        unique identifier of the property to delete
     * @param principal authenticated principal of the user requesting deletion
     * @throws ResponseStatusException with {@link HttpStatus#NOT_FOUND} if no matching property
     *                                 exists, or {@link HttpStatus#FORBIDDEN} if the caller is
     *                                 not the property owner
     */
    @DeleteMapping("/{id}")
    public void deleteProperty(@PathVariable int id, Principal principal) {

        // Retrieve the property and its associated landlord to validate existence and ownership.
        Property property = propertyRepository.findPropertyWithLandlord(id);

        if (property == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Property not found."
            );
        }

        // Resolve the currently authenticated landlord.
        String email = principal.getName();
        User loggedInLandlord = userRepository.findByEmail(email);

        // Enforce ownership before permitting permanent removal of the listing.
        if (property.getLandlord().getId() != loggedInLandlord.getId()) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You are not allowed to delete this property."
            );
        }

        // Delete the verified listing.
        propertyRepository.deleteById(id);
    }
}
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

/**
 * REST API controller managing rental property photo galleries and binary image assets
 * for Splendid Rental Homes.
 *
 * <p>Business rules: Listing photos are publicly viewable to help prospective tenants
 * evaluate homes, while creating, replacing, or deleting property images is restricted to
 * authenticated {@code LANDLORD} accounts that own the associated listing(s). Allows
 * cross-origin requests from local frontend development ports 5173 and 5174.</p>
 */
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

    /**
     * Resolves the authenticated caller and verifies they hold the {@code LANDLORD} role.
     *
     * @param principal authenticated user principal
     * @return verified landlord user entity
     * @throws ResponseStatusException with {@link HttpStatus#FORBIDDEN} if the user does not
     *                                 exist or is not a landlord (e.g., a {@code TENANT})
     */
    private User getLoggedInLandlord(Principal principal) {
        User landlord = userRepository.findByEmail(principal.getName());

        // Block tenants or unrecognized accounts from modifying listing media.
        if (landlord == null || !"LANDLORD".equalsIgnoreCase(landlord.getRole())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Only landlords can manage property images."
            );
        }

        return landlord;
    }

    /**
     * Verifies that the acting landlord owns the rental property associated with a photo.
     *
     * @param property target property listing
     * @param landlord authenticated landlord performing the action
     * @throws ResponseStatusException with {@link HttpStatus#FORBIDDEN} if another landlord
     *                                 owns the property
     */
    private void checkPropertyOwnership(Property property, User landlord) {
        if (property.getLandlord().getId() != landlord.getId()) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You are not allowed to manage images for this property."
            );
        }
    }

    /**
     * Uploads and attaches a new image file to a landlord-owned property listing.
     *
     * @param propertyId identifier of the listing receiving the new photo
     * @param image      multipart image file uploaded by the landlord
     * @param principal  authenticated landlord principal
     * @return DTO metadata for the newly stored property image
     * @throws ResponseStatusException with {@link HttpStatus#FORBIDDEN} for non-landlords or
     *                                 non-owners, {@link HttpStatus#NOT_FOUND} if the property
     *                                 does not exist, or {@link HttpStatus#BAD_REQUEST} if the
     *                                 file is empty or unreadable
     */
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public PropertyImageResponseDTO addPropertyImage(
            @RequestParam int propertyId,
            @RequestParam("image") MultipartFile image,
            Principal principal) {

        User landlord = getLoggedInLandlord(principal);

        // Load the listing with its landlord so ownership can be enforced before upload.
        Property property = propertyRepository.findPropertyWithLandlord(propertyId);

        if (property == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Property not found."
            );
        }

        checkPropertyOwnership(property, landlord);

        // Reject blank/empty uploads so listings do not receive broken image entries.
        if (image.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Please select an image."
            );
        }

        try {
            // Store the uploaded binary payload alongside the original filename and property link.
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

    /**
     * Lists metadata for all property images across the rental catalog.
     *
     * @return list of image DTOs for all properties
     */
    @GetMapping
    public List<PropertyImageResponseDTO> getAllPropertyImages() {
        return propertyImageRepository.findAll().stream()
                .map(PropertyImageResponseDTO::fromPropertyImage)
                .toList();
    }

    /**
     * Lists image metadata associated with a specific rental property.
     *
     * @param propertyId identifier of the property whose gallery is requested
     * @return list of image DTOs belonging to the given property
     */
    @GetMapping("/property/{propertyId}")
    public List<PropertyImageResponseDTO> getPropertyImages(
            @PathVariable int propertyId) {

        return propertyImageRepository.findByPropertyId(propertyId).stream()
                .map(PropertyImageResponseDTO::fromPropertyImage)
                .toList();
    }

    /**
     * Streams the raw binary image bytes for rendering in browsers or frontend galleries.
     *
     * <p>Infers the HTTP media type from the stored filename, falling back to
     * {@link MediaType#APPLICATION_OCTET_STREAM} when the extension is unrecognized.</p>
     *
     * @param id unique identifier of the property image
     * @return HTTP 200 OK response containing raw image bytes and inferred content type
     * @throws ResponseStatusException with {@link HttpStatus#NOT_FOUND} if no image matches {@code id}
     */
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

    /**
     * Retrieves metadata details for a single property image by identifier.
     *
     * @param id unique identifier of the property image
     * @return image metadata DTO
     * @throws ResponseStatusException with {@link HttpStatus#NOT_FOUND} if no image matches {@code id}
     */
    @GetMapping("/{id}")
    public PropertyImageResponseDTO getPropertyImageById(@PathVariable int id) {

        PropertyImage propertyImage = propertyImageRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Property image not found."
                ));

        return PropertyImageResponseDTO.fromPropertyImage(propertyImage);
    }

    /**
     * Replaces an existing property image with a newly uploaded file and optionally
     * reassigns the image to another property owned by the same landlord.
     *
     * <p>Business rule: Ownership is checked on both the image's current property and the
     * target {@code propertyId} listing so a landlord cannot move or overwrite photos on
     * properties they do not own.</p>
     *
     * @param id         identifier of the existing image to replace
     * @param propertyId identifier of the property listing to associate with the updated image
     * @param image      replacement multipart image file
     * @param principal  authenticated landlord principal
     * @return DTO metadata for the updated image
     * @throws ResponseStatusException with {@link HttpStatus#FORBIDDEN}, {@link HttpStatus#NOT_FOUND},
     *                                 or {@link HttpStatus#BAD_REQUEST} when authorization,
     *                                 existence, or file checks fail
     */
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

        // Ensure the landlord owns the listing currently linked to this image.
        Property existingProperty = propertyRepository.findPropertyWithLandlord(
                existingImage.getProperty().getId()
        );

        checkPropertyOwnership(existingProperty, landlord);

        // Ensure the target listing exists and is also owned by this landlord.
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

            // Clear any legacy external URL because this record now stores uploaded file bytes.
            existingImage.setImageUrl(null);

            PropertyImage updatedImage = propertyImageRepository.save(existingImage);

            return PropertyImageResponseDTO.fromPropertyImage(updatedImage);

        } catch (IOException e) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Could not read the uploaded image."
            );
        }
    }

    /**
     * Permanently deletes a property image when requested by the landlord who owns the
     * associated property listing.
     *
     * @param id        identifier of the property image to remove
     * @param principal authenticated landlord principal
     * @throws ResponseStatusException with {@link HttpStatus#FORBIDDEN} if the caller is not a
     *                                 landlord or does not own the listing, or
     *                                 {@link HttpStatus#NOT_FOUND} if the image does not exist
     */
    @DeleteMapping("/{id}")
    public void deletePropertyImage(@PathVariable int id, Principal principal) {

        User landlord = getLoggedInLandlord(principal);

        PropertyImage propertyImage = propertyImageRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Property image not found."
                ));

        // Verify ownership of the listing before removing its photo.
        Property property = propertyRepository.findPropertyWithLandlord(
                propertyImage.getProperty().getId()
        );

        checkPropertyOwnership(property, landlord);

        propertyImageRepository.delete(propertyImage);
    }
}
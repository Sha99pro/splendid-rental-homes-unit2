package com.splendid.splendid_rental_homes.controller;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.bind.annotation.CrossOrigin;
import com.splendid.splendid_rental_homes.dto.RentalApplicationStatusRequest;
import com.splendid.splendid_rental_homes.model.Property;
import com.splendid.splendid_rental_homes.model.RentalApplication;
import com.splendid.splendid_rental_homes.model.User;
import com.splendid.splendid_rental_homes.repository.PropertyRepository;
import com.splendid.splendid_rental_homes.repository.RentalApplicationRepository;
import com.splendid.splendid_rental_homes.repository.UserRepository;
import org.springframework.web.bind.annotation.*;
import com.splendid.splendid_rental_homes.dto.RentalApplicationRequest;
import com.splendid.splendid_rental_homes.dto.RentalApplicationResponseDTO;

import java.time.LocalDateTime;
import java.util.List;

/**
 * REST API controller managing rental application submissions, landlord review queues,
 * applicant tracking, and application lifecycle statuses for Splendid Rental Homes.
 *
 * <p>Allows cross-origin requests from the local frontend development server on port 5173.</p>
 */
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/rental-applications")
public class RentalApplicationController {

    private final RentalApplicationRepository rentalApplicationRepository;
    private final UserRepository userRepository;
    private final PropertyRepository propertyRepository;

    public RentalApplicationController(
            RentalApplicationRepository rentalApplicationRepository,
            UserRepository userRepository,
            PropertyRepository propertyRepository) {
        this.rentalApplicationRepository = rentalApplicationRepository;
        this.userRepository = userRepository;
        this.propertyRepository = propertyRepository;
    }

    /**
     * Retrieves all rental applications across the platform.
     *
     * @return list of rental application summary DTOs
     */
    @GetMapping
    public List<RentalApplicationResponseDTO> getAllRentalApplications() {
        return rentalApplicationRepository.findAll().stream()
                .map(RentalApplicationResponseDTO::fromRentalApplication)
                .toList();
    }

    /**
     * Retrieves details for a single rental application by its unique identifier.
     *
     * @param id unique identifier of the rental application
     * @return matching application DTO, or {@code null} when no application exists with {@code id}
     */
    @GetMapping("/{id}")
    public RentalApplicationResponseDTO getRentalApplicationById(@PathVariable int id) {
        RentalApplication rentalApplication = rentalApplicationRepository.findById(id).orElse(null);
        if (rentalApplication == null) {
            return null;
        }
        return RentalApplicationResponseDTO.fromRentalApplication(rentalApplication);
    }

    /**
     * Retrieves all rental applications submitted for properties owned by a specific landlord,
     * supporting landlord review and screening workflows.
     *
     * @param landlordId unique identifier of the landlord owning the target properties
     * @return list of application DTOs associated with the landlord's listings
     */
    @GetMapping("/landlord/{landlordId}")
    public List<RentalApplicationResponseDTO> getRentalApplicationsByLandlordId(@PathVariable int landlordId) {
        return rentalApplicationRepository.findByPropertyLandlordId(landlordId).stream()
                .map(RentalApplicationResponseDTO::fromRentalApplication)
                .toList();
    }

    /**
     * Retrieves all rental applications submitted by a specific prospective tenant so they can
     * track the progress of their housing requests.
     *
     * @param applicantId unique identifier of the tenant applicant
     * @return list of application DTOs submitted by the given applicant
     */
    @GetMapping("/tenant/{applicantId}")
    public List<RentalApplicationResponseDTO> getRentalApplicationsByTenant(@PathVariable int applicantId) {
        return rentalApplicationRepository.findByApplicantId(applicantId).stream()
                .map(RentalApplicationResponseDTO::fromRentalApplication)
                .toList();
    }

    /**
     * Removes a rental application record by identifier.
     *
     * @param id unique identifier of the rental application to delete
     */
    @DeleteMapping("/{id}")
    public void deleteRentalApplication(@PathVariable int id) {
        rentalApplicationRepository.deleteById(id);
    }

    /**
     * Updates the review status of an existing rental application (for example, moving an
     * application from {@code Pending} to {@code Approved} or {@code Rejected}).
     *
     * @param id      unique identifier of the rental application being reviewed
     * @param request payload containing the new application status
     * @return updated rental application DTO
     * @throws RuntimeException if no rental application exists with {@code id}
     */
    @PutMapping("/{id}/status")
    public RentalApplicationResponseDTO updateRentalApplicationStatus(
            @PathVariable int id,
            @RequestBody RentalApplicationStatusRequest request) {

        RentalApplication rentalApplication = rentalApplicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Rental application not found"));

        // Apply the landlord's or system's updated decision status to the application.
        rentalApplication.setStatus(request.getStatus());
        RentalApplication updatedApplication = rentalApplicationRepository.save(rentalApplication);

        return RentalApplicationResponseDTO.fromRentalApplication(updatedApplication);
    }

    /**
     * Submits a new rental application for a property on behalf of a tenant applicant.
     *
     * <p>Business rules: Both the target property and tenant applicant must exist; a tenant
     * cannot submit a duplicate application for the same property while an active application
     * ({@code Pending} or {@code Approved}) already exists; newly created applications start in
     * {@code Pending} status with a current submission timestamp.</p>
     *
     * @param request application details including property ID, applicant ID, lease preferences,
     *                income/employment info, and personal notes
     * @return DTO representation of the newly created {@code Pending} application
     * @throws RuntimeException       if the referenced property or applicant does not exist
     * @throws ResponseStatusException with {@link HttpStatus#CONFLICT} if the applicant already
     *                                has a {@code Pending} or {@code Approved} application for the property
     */
    @PostMapping
    public RentalApplicationResponseDTO addRentalApplication(@RequestBody RentalApplicationRequest request) {

        // Verify that the target rental listing exists before accepting an application.
        Property property = propertyRepository.findById(request.getPropertyId())
                .orElseThrow(() -> new RuntimeException("Property not found"));

        // Verify that the applicant account exists in the user directory.
        User applicant = userRepository.findById(request.getApplicantId())
                .orElseThrow(() -> new RuntimeException("Applicant not found"));

        // Prevent duplicate concurrent or already-approved applications from the same tenant on one property.
        boolean hasActiveApplication =
                rentalApplicationRepository.existsByPropertyIdAndApplicantIdAndStatusIn(
                        request.getPropertyId(),
                        request.getApplicantId(),
                        List.of("Pending", "Approved")
                );

        // Reject submission with 409 Conflict if a Pending or Approved application is already on file.
        if (hasActiveApplication) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "You already have an active application for this property."
            );
        }

        // Assemble the rental application with applicant qualifications and desired lease terms.
        RentalApplication rentalApplication = new RentalApplication();

        rentalApplication.setProperty(property);
        rentalApplication.setApplicant(applicant);
        rentalApplication.setMessage(request.getMessage());
        rentalApplication.setLeaseStartDate(request.getLeaseStartDate());
        rentalApplication.setLeaseLength(request.getLeaseLength());
        rentalApplication.setMonthlyIncome(request.getMonthlyIncome());
        rentalApplication.setCurrentEmployer(request.getCurrentEmployer());
        rentalApplication.setCurrentAddress(request.getCurrentAddress());
        rentalApplication.setApplicationDetails(request.getApplicationDetails());

        // Initialize every newly submitted application as Pending and record submission time.
        rentalApplication.setStatus("Pending");
        rentalApplication.setSubmittedAt(LocalDateTime.now());

        // Persist and return the created application.
        RentalApplication savedApplication = rentalApplicationRepository.save(rentalApplication);

        return RentalApplicationResponseDTO.fromRentalApplication(savedApplication);
    }
}
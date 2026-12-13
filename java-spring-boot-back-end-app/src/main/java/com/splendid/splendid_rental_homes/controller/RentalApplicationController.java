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

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/rental-applications")
public class RentalApplicationController {
    private final RentalApplicationRepository rentalApplicationRepository;
    private final UserRepository userRepository;
    private final PropertyRepository propertyRepository;

    public RentalApplicationController(RentalApplicationRepository rentalApplicationRepository, UserRepository userRepository, PropertyRepository propertyRepository) {
        this.rentalApplicationRepository = rentalApplicationRepository;
        this.userRepository = userRepository;
        this.propertyRepository = propertyRepository;
    }

    @GetMapping
    public List<RentalApplicationResponseDTO> getAllRentalApplications() {
        return rentalApplicationRepository.findAll().stream()
                .map(RentalApplicationResponseDTO::fromRentalApplication)
                .toList();
    }

    @GetMapping("/{id}")
    public RentalApplicationResponseDTO getRentalApplicationById(@PathVariable int id) {
        RentalApplication rentalApplication = rentalApplicationRepository.findById(id).orElse(null);
        if (rentalApplication == null) {
            return null;
        }
        return RentalApplicationResponseDTO.fromRentalApplication(rentalApplication);
    }

    @GetMapping("/landlord/{landlordId}")
    public List<RentalApplicationResponseDTO> getRentalApplicationsByLandlordId(@PathVariable int landlordId) {
        return rentalApplicationRepository.findByPropertyLandlordId(landlordId).stream()
                .map(RentalApplicationResponseDTO::fromRentalApplication)
                .toList();
    }

    @GetMapping("/tenant/{applicantId}")
    public List<RentalApplicationResponseDTO> getRentalApplicationsByTenant(@PathVariable int applicantId) {
        return rentalApplicationRepository.findByApplicantId(applicantId).stream()
                .map(RentalApplicationResponseDTO::fromRentalApplication)
                .toList();
    }

    @DeleteMapping("/{id}")
    public void deleteRentalApplication(@PathVariable int id) {
        rentalApplicationRepository.deleteById(id);
    }

    @PutMapping ("/{id}/status")
    public RentalApplicationResponseDTO updateRentalApplicationStatus(@PathVariable int id, @RequestBody RentalApplicationStatusRequest request) {
        RentalApplication rentalApplication = rentalApplicationRepository.findById(id).orElseThrow(() -> new RuntimeException("Rental application not found"));
        rentalApplication.setStatus(request.getStatus());
        RentalApplication updatedApplication = rentalApplicationRepository.save(rentalApplication);

        return RentalApplicationResponseDTO.fromRentalApplication(updatedApplication);
    }


    @PostMapping
    public RentalApplicationResponseDTO addRentalApplication(@RequestBody RentalApplicationRequest request) {

        // Find the property
        Property property = propertyRepository.findById(request.getPropertyId())
                .orElseThrow(() -> new RuntimeException("Property not found"));

        // Find the tenant
        User applicant = userRepository.findById(request.getApplicantId())
                .orElseThrow(() -> new RuntimeException("Applicant not found"));

        // Check whether this tenant already has an active application
        boolean hasActiveApplication =
                rentalApplicationRepository.existsByPropertyIdAndApplicantIdAndStatusIn(
                        request.getPropertyId(),
                        request.getApplicantId(),
                        List.of("Pending", "Approved")
                );

        // Stop the submission if an active application already exists
        if (hasActiveApplication) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "You already have an active application for this property."
            );
        }

        // Create a new rental application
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

        rentalApplication.setStatus("Pending");
        rentalApplication.setSubmittedAt(LocalDateTime.now());

        // Save the application
        RentalApplication savedApplication = rentalApplicationRepository.save(rentalApplication);

        return RentalApplicationResponseDTO.fromRentalApplication(savedApplication);
    }

}

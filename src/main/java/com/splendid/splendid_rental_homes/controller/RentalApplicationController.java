package com.splendid.splendid_rental_homes.controller;

import com.splendid.splendid_rental_homes.dto.RentalApplicationStatusRequest;
import com.splendid.splendid_rental_homes.model.Property;
import com.splendid.splendid_rental_homes.model.RentalApplication;
import com.splendid.splendid_rental_homes.model.User;
import com.splendid.splendid_rental_homes.repository.PropertyRepository;
import com.splendid.splendid_rental_homes.repository.RentalApplicationRepository;
import com.splendid.splendid_rental_homes.repository.UserRepository;
import org.springframework.web.bind.annotation.*;
import com.splendid.splendid_rental_homes.dto.RentalApplicationRequest;

import java.time.LocalDateTime;
import java.util.List;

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
    public List<RentalApplication> getAllRentalApplications() {
        return rentalApplicationRepository.findAll();
    }

    @GetMapping("/{id}")
    public RentalApplication getRentalApplicationById(@PathVariable int id) {
        return rentalApplicationRepository.findById(id).orElse(null);
    }

    @GetMapping("/landlord/{landlordId}")
    public List<RentalApplication> getRentalApplicationsByLandlordId(@PathVariable int landlordId) {
        return rentalApplicationRepository.findByPropertyLandlordId(landlordId);
    }

    @GetMapping("/tenant/{applicantId}")
    public List<RentalApplication> getRentalApplicationsByTenant(@PathVariable int applicantId) {
        return rentalApplicationRepository.findByApplicantId(applicantId);
    }

    @DeleteMapping("/{id}")
    public void deleteRentalApplication(@PathVariable int id) {
        rentalApplicationRepository.deleteById(id);
    }

    @PutMapping ("/{id}/status")
    public RentalApplication updateRentalApplicationStatus(@PathVariable int id, @RequestBody RentalApplicationStatusRequest request) {
        RentalApplication rentalApplication = rentalApplicationRepository.findById(id).orElseThrow(() -> new RuntimeException("Rental application not found"));
        rentalApplication.setStatus(request.getStatus());
        return rentalApplicationRepository.save(rentalApplication);
    }

    @PostMapping
    public RentalApplication addRentalApplication(@RequestBody RentalApplicationRequest request) {
        Property property = propertyRepository.findById(request.getPropertyId()).orElseThrow(() -> new RuntimeException("Property not found"));

        User applicant = userRepository.findById(request.getApplicantId()).orElseThrow(() -> new RuntimeException("Applicant not found"));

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
        rentalApplication.setActiveApplicationKey(1);

        return rentalApplicationRepository.save(rentalApplication);
    }




}

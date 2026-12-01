
package com.splendid.splendid_rental_homes.dto;

import com.splendid.splendid_rental_homes.model.RentalApplication;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class RentalApplicationResponseDTO {

    private int id;
    private int propertyId;
    private String propertyAddress;
    private int applicantId;
    private String applicantFirstName;
    private String applicantLastName;
    private String applicantEmail;
    private String status;
    private LocalDate leaseStartDate;
    private int leaseLength;
    private double monthlyIncome;
    private String currentEmployer;
    private String currentAddress;
    private String applicationDetails;
    private String message;
    private LocalDateTime submittedAt;

    // Parameterized constructor
    public RentalApplicationResponseDTO(
            int id,
            int propertyId,
            String propertyAddress,
            int applicantId,
            String applicantFirstName,
            String applicantLastName,
            String applicantEmail,
            String status,
            LocalDate leaseStartDate,
            int leaseLength,
            double monthlyIncome,
            String currentEmployer,
            String currentAddress,
            String applicationDetails,
            String message,
            LocalDateTime submittedAt) {

        this.id = id;
        this.propertyId = propertyId;
        this.propertyAddress = propertyAddress;
        this.applicantId = applicantId;
        this.applicantFirstName = applicantFirstName;
        this.applicantLastName = applicantLastName;
        this.applicantEmail = applicantEmail;
        this.status = status;
        this.leaseStartDate = leaseStartDate;
        this.leaseLength = leaseLength;
        this.monthlyIncome = monthlyIncome;
        this.currentEmployer = currentEmployer;
        this.currentAddress = currentAddress;
        this.applicationDetails = applicationDetails;
        this.message = message;
        this.submittedAt = submittedAt;
    }

    // Converts RentalApplication entity into response DTO
    public static RentalApplicationResponseDTO fromRentalApplication(
            RentalApplication rentalApplication) {

        return new RentalApplicationResponseDTO(
                rentalApplication.getId(),
                rentalApplication.getProperty().getId(),
                rentalApplication.getProperty().getAddress(),
                rentalApplication.getApplicant().getId(),
                rentalApplication.getApplicant().getFirstName(),
                rentalApplication.getApplicant().getLastName(),
                rentalApplication.getApplicant().getEmail(),
                rentalApplication.getStatus(),
                rentalApplication.getLeaseStartDate(),
                rentalApplication.getLeaseLength(),
                rentalApplication.getMonthlyIncome(),
                rentalApplication.getCurrentEmployer(),
                rentalApplication.getCurrentAddress(),
                rentalApplication.getApplicationDetails(),
                rentalApplication.getMessage(),
                rentalApplication.getSubmittedAt()
        );
    }

    // Getters
    public int getId() {
        return id;
    }

    public int getPropertyId() {
        return propertyId;
    }

    public String getPropertyAddress() {
        return propertyAddress;
    }

    public int getApplicantId() {
        return applicantId;
    }

    public String getApplicantFirstName() {
        return applicantFirstName;
    }

    public String getApplicantLastName() {
        return applicantLastName;
    }

    public String getApplicantEmail() {
        return applicantEmail;
    }

    public String getStatus() {
        return status;
    }

    public LocalDate getLeaseStartDate() {
        return leaseStartDate;
    }

    public int getLeaseLength() {
        return leaseLength;
    }

    public double getMonthlyIncome() {
        return monthlyIncome;
    }

    public String getCurrentEmployer() {
        return currentEmployer;
    }

    public String getCurrentAddress() {
        return currentAddress;
    }

    public String getApplicationDetails() {
        return applicationDetails;
    }

    public String getMessage() {
        return message;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }
}

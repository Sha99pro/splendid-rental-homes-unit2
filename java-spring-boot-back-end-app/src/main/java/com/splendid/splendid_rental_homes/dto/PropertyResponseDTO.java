package com.splendid.splendid_rental_homes.dto;

import com.splendid.splendid_rental_homes.model.Property;

public class PropertyResponseDTO {
    private int id;
    private String address;
    private String city;
    private String state;
    private String zipCode;
    private String propertyType;
    private Integer squareFeet;
    private String title;
    private String amenities;
    private double securityDeposit;
    private double applicationFee;
    private String leaseTerm;
    private String landlordPhone;
    private String contactName;
    private String contactEmail;
    private String contactPhone;
    private double rent;
    private int bedrooms;
    private double bathrooms;
    private String description;
    private boolean available;
    private int landlordId;
    private String landlordFirstName;
    private String landlordLastName;
    private String landlordEmail;

    public PropertyResponseDTO() {
    }

    public PropertyResponseDTO(int id, String address, String city, String state,
                               String zipCode, String propertyType, Integer squareFeet,
                               String title, String amenities, double securityDeposit,
                               double applicationFee, String leaseTerm, double rent,
                               int bedrooms, double bathrooms, String description,
                               boolean available, int landlordId,
                               String landlordFirstName, String landlordLastName,
                               String landlordEmail, String landlordPhone, String contactName, String contactEmail, String contactPhone) {

        this.id = id;
        this.address = address;
        this.city = city;
        this.state = state;
        this.zipCode = zipCode;
        this.propertyType = propertyType;
        this.squareFeet = squareFeet;
        this.title = title;
        this.amenities = amenities;
        this.securityDeposit = securityDeposit;
        this.applicationFee = applicationFee;
        this.leaseTerm = leaseTerm;
        this.rent = rent;
        this.bedrooms = bedrooms;
        this.bathrooms = bathrooms;
        this.description = description;
        this.available = available;
        this.landlordId = landlordId;
        this.landlordFirstName = landlordFirstName;
        this.landlordLastName = landlordLastName;
        this.landlordEmail = landlordEmail;
        this.landlordPhone = landlordPhone;
        this.contactName = contactName;
        this.contactEmail = contactEmail;
        this.contactPhone = contactPhone;
    }

    public static PropertyResponseDTO fromProperty(Property property) {
        return new PropertyResponseDTO(
                property.getId(),
                property.getAddress(),
                property.getCity(),
                property.getState(),
                property.getZipCode(),
                property.getPropertyType(),
                property.getSquareFeet(),
                property.getTitle(),
                property.getAmenities(),
                property.getSecurityDeposit(),
                property.getApplicationFee(),
                property.getLeaseTerm(),
                property.getRent(),
                property.getBedrooms(),
                property.getBathrooms(),
                property.getDescription(),
                property.isAvailable(),
                property.getLandlord().getId(),
                property.getLandlord().getFirstName(),
                property.getLandlord().getLastName(),
                property.getLandlord().getEmail(),
                property.getLandlord().getPhone(),
                property.getContactName(),
                property.getContactEmail(),
                property.getContactPhone()
        );
    }

    public int getId() {
        return id;
    }

    public String getAddress() {
        return address;
    }

    public String getCity() {
        return city;
    }

    public double getRent() {
        return rent;
    }

    public String getState() {
        return state;
    }

    public String getZipCode() {
        return zipCode;
    }

    public int getBedrooms() {
        return bedrooms;
    }

    public double getRentAmount() {
        return rent;
    }

    public double getBathrooms() {
        return bathrooms;
    }

    public String getDescription() {
        return description;
    }

    public String getContactName() {
        return contactName;
    }

    public String getContactEmail() {
        return contactEmail;
    }

    public String getContactPhone() {
        return contactPhone;
    }

    public String getPropertyType() {
        return propertyType;
    }

    public Integer getSquareFeet() {
        return squareFeet;
    }

    public boolean isAvailable() {
        return available;
    }

    public int getLandlordId() {
        return landlordId;
    }

    public String getLandlordFirstName() {
        return landlordFirstName;
    }

    public String getLandlordLastName() {
        return landlordLastName;
    }

    public String getLandlordEmail() {
        return landlordEmail;
    }

    public String getTitle() {
        return title;
    }

    public String getAmenities() {
        return amenities;
    }

    public double getSecurityDeposit() {
        return securityDeposit;
    }

    public double getApplicationFee() {
        return applicationFee;
    }

    public String getLeaseTerm() {
        return leaseTerm;
    }

    public String getLandlordPhone() {
        return landlordPhone;
    }
}

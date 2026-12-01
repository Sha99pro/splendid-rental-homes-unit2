package com.splendid.splendid_rental_homes.dto;

import com.splendid.splendid_rental_homes.model.Property;

public class PropertyResponseDTO {
    private int id;
    private String address;
    private String city;
    private String state;
    private String zipCode;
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

    public PropertyResponseDTO(int id, String address, String city, String state, String zipCode, double rent, int bedrooms, double bathrooms, String description, boolean available, int landlordId, String landlordFirstName, String landlordLastName, String landlordEmail) {
        this.id = id;
        this.address = address;
        this.city = city;
        this.state = state;
        this.zipCode = zipCode;
        this.rent = rent;
        this.bedrooms = bedrooms;
        this.bathrooms = bathrooms;
        this.description = description;
        this.available = available;
        this.landlordId = landlordId;
        this.landlordFirstName = landlordFirstName;
        this.landlordLastName = landlordLastName;
        this.landlordEmail = landlordEmail;
    }

    public static PropertyResponseDTO fromProperty(Property property) {
        return new PropertyResponseDTO(property .getId(),
                property.getAddress(),
                property.getCity(),
                property.getState(),
                property.getZipCode(),
                property.getRent(),
                property.getBedrooms(),
                property.getBathrooms(),
                property.getDescription(),
                property.isAvailable(),
                property.getLandlord().getId(),
                property.getLandlord().getFirstName(),
                property.getLandlord().getLastName(),
                property.getLandlord().getEmail());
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

}

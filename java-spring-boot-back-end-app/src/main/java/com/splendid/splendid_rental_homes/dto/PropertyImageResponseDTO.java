package com.splendid.splendid_rental_homes.dto;

import com.splendid.splendid_rental_homes.model.PropertyImage;

public class PropertyImageResponseDTO {

    private int id;
    private int propertyId;
    private String imageName;
    private String imageUrl;

    public PropertyImageResponseDTO(
            int id,
            int propertyId,
            String imageName,
            String imageUrl) {

        this.id = id;
        this.propertyId = propertyId;
        this.imageName = imageName;
        this.imageUrl = imageUrl;
    }

    // Convert the image entity into a response DTO.
    // Convert the image entity into a response DTO.
    public static PropertyImageResponseDTO fromPropertyImage(
            PropertyImage propertyImage) {

        // New images use the binary image endpoint.
        // Older images continue using their saved URL.
        String imageUrl;

        if (propertyImage.getImageName() != null) {
            imageUrl = "/property-images/" + propertyImage.getId() + "/file";
        } else {
            imageUrl = propertyImage.getImageUrl();
        }

        return new PropertyImageResponseDTO(
                propertyImage.getId(),
                propertyImage.getProperty().getId(),
                propertyImage.getImageName(),
                imageUrl
        );
    }

    public int getId() {
        return id;
    }

    public int getPropertyId() {
        return propertyId;
    }

    public String getImageName() {
        return imageName;
    }

    public String getImageUrl() {
        return imageUrl;
    }
}
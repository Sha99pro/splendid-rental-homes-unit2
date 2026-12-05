package com.splendid.splendid_rental_homes.dto;

import com.splendid.splendid_rental_homes.model.PropertyImage;

public class PropertyImageResponseDTO {
    private int id;
    private int propertyId;
    private String imageUrl;

    public PropertyImageResponseDTO(int id, int propertyId, String imageUrl) {
        this.id = id;
        this.propertyId = propertyId;
        this.imageUrl = imageUrl;
    }

    public static PropertyImageResponseDTO fromPropertyImage(PropertyImage propertyImage) {
        return new PropertyImageResponseDTO(
                propertyImage.getId(),
                propertyImage.getProperty().getId(),
                propertyImage.getImageUrl()
        );
    }

    public int getId() {
        return id;
    }

    public int getPropertyId() {
        return propertyId;
    }

    public String getImageUrl() {
        return imageUrl;
    }
}

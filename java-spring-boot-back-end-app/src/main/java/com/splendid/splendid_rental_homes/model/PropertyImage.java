
package com.splendid.splendid_rental_homes.model;

import jakarta.persistence.*;

@Entity
@Table(name = "property_images")
public class PropertyImage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    // Store the original image file name.
    private String imageName;

    // Store the actual image file as binary data.
    @Lob
    @Column(columnDefinition = "LONGBLOB")
    private byte[] imageData;

    // Keep the URL for older images already saved in the database.
    private String imageUrl;

    @ManyToOne
    @JoinColumn(name = "property_id")
    private Property property;

    public PropertyImage() {
    }

    public PropertyImage(String imageName, byte[] imageData, Property property) {
        this.imageName = imageName;
        this.imageData = imageData;
        this.property = property;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getImageName() {
        return imageName;
    }

    public void setImageName(String imageName) {
        this.imageName = imageName;
    }

    public byte[] getImageData() {
        return imageData;
    }

    public void setImageData(byte[] imageData) {
        this.imageData = imageData;
    }

    public Property getProperty() {
        return property;
    }

    public void setProperty(Property property) {
        this.property = property;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }
}

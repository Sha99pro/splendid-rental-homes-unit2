package com.splendid.splendid_rental_homes.controller;

import com.splendid.splendid_rental_homes.dto.PropertyResponseDTO;
import com.splendid.splendid_rental_homes.model.Property;
import com.splendid.splendid_rental_homes.model.User;
import com.splendid.splendid_rental_homes.repository.PropertyRepository;
import com.splendid.splendid_rental_homes.repository.UserRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PropertyControllerTest {

    @Mock
    private PropertyRepository propertyRepository;

    @Mock
    private UserRepository userRepository;

    @Mock
    private Principal principal;

    @InjectMocks
    private PropertyController propertyController;

    private User createUser(int id, String email) {
        User user = new User();
        user.setId(id);
        user.setEmail(email);
        return user;
    }

    private Property createProperty(int id, String title, User landlord) {
        Property property = new Property();
        property.setId(id);
        property.setTitle(title);
        property.setLandlord(landlord);
        return property;
    }

    @Test
    @DisplayName("Should return all properties mapped to DTOs for public catalog browsing")
    void getAllProperties_returnsMappedList() {
        User owner = createUser(1, "landlord@splendid.com");
        Property p1 = createProperty(10, "Downtown Loft", owner);
        Property p2 = createProperty(11, "Suburban Cottage", owner);
        when(propertyRepository.findAll()).thenReturn(List.of(p1, p2));

        List<PropertyResponseDTO> result = propertyController.getAllProperties();

        assertEquals(2, result.size());
        verify(propertyRepository, times(1)).findAll();
    }

    @Test
    @DisplayName("Should return property DTO when property ID exists")
    void getPropertyById_whenFound_returnsDto() {
        User owner = createUser(1, "landlord@splendid.com");
        Property property = createProperty(10, "Downtown Loft", owner);
        when(propertyRepository.findById(10)).thenReturn(Optional.of(property));

        PropertyResponseDTO result = propertyController.getPropertyById(10);

        assertNotNull(result);
        verify(propertyRepository, times(1)).findById(10);
    }

    @Test
    @DisplayName("Should return null when property ID does not exist")
    void getPropertyById_whenNotFound_returnsNull() {
        when(propertyRepository.findById(99)).thenReturn(Optional.empty());

        PropertyResponseDTO result = propertyController.getPropertyById(99);

        assertNull(result);
    }

    @Test
    @DisplayName("Should assign authenticated landlord as owner and save new property")
    void addProperty_assignsAuthenticatedLandlordAndSaves() {
        User landlord = createUser(5, "owner@splendid.com");
        Property incoming = createProperty(0, "Lakeview Townhome", null);
        Property saved = createProperty(20, "Lakeview Townhome", landlord);

        when(principal.getName()).thenReturn("owner@splendid.com");
        when(userRepository.findByEmail("owner@splendid.com")).thenReturn(landlord);
        when(propertyRepository.save(incoming)).thenReturn(saved);

        PropertyResponseDTO result = propertyController.addProperty(incoming, principal);

        assertNotNull(result);
        assertEquals(landlord, incoming.getLandlord());
        verify(propertyRepository, times(1)).save(incoming);
    }

    @Test
    @DisplayName("Should update property fields when authenticated user is the property owner")
    void updateProperty_whenOwner_updatesAndReturnsDto() {
        User owner = createUser(1, "owner@splendid.com");
        Property existing = createProperty(10, "Old Title", owner);
        existing.setAvailable(true);

        Property updates = new Property();
        updates.setTitle("New Title");
        updates.setAddress("123 Maple St");
        updates.setCity("St. Louis");
        updates.setState("MO");
        updates.setZipCode("63101");
        updates.setPropertyType("Apartment");
        updates.setSquareFeet(1100);
        updates.setBedrooms(2);
        updates.setBathrooms(2.0);
        updates.setRent(1850.0);
        updates.setSecurityDeposit(1850.0);
        updates.setApplicationFee(50.0);
        updates.setLeaseTerm("12 months");
        updates.setAmenities("Pool, Gym");
        updates.setDescription("Updated unit");
        updates.setAvailable(false);
        updates.setContactName("Jane Doe");
        updates.setContactEmail("leasing@splendid.com");
        updates.setContactPhone("555-0199");

        when(propertyRepository.findPropertyWithLandlord(10)).thenReturn(existing);
        when(principal.getName()).thenReturn("owner@splendid.com");
        when(userRepository.findByEmail("owner@splendid.com")).thenReturn(owner);
        when(propertyRepository.save(existing)).thenReturn(existing);

        PropertyResponseDTO result = propertyController.updateProperty(10, updates, principal);

        assertNotNull(result);
        assertEquals("New Title", existing.getTitle());
        assertEquals("123 Maple St", existing.getAddress());
        assertEquals(1850.0, existing.getRent());
        assertFalse(existing.isAvailable());
        verify(propertyRepository, times(1)).save(existing);
    }

    @Test
    @DisplayName("Should return null when updating a non-existent property")
    void updateProperty_whenPropertyMissing_returnsNull() {
        when(propertyRepository.findPropertyWithLandlord(404)).thenReturn(null);

        PropertyResponseDTO result = propertyController.updateProperty(404, new Property(), principal);

        assertNull(result);
        verify(propertyRepository, never()).save(any());
    }

    @Test
    @DisplayName("Should throw FORBIDDEN when non-owner attempts to update property")
    void updateProperty_whenNotOwner_throwsForbidden() {
        User owner = createUser(1, "owner@splendid.com");
        User otherUser = createUser(2, "other@splendid.com");
        Property existing = createProperty(10, "Protected Home", owner);

        when(propertyRepository.findPropertyWithLandlord(10)).thenReturn(existing);
        when(principal.getName()).thenReturn("other@splendid.com");
        when(userRepository.findByEmail("other@splendid.com")).thenReturn(otherUser);

        ResponseStatusException ex = assertThrows(
                ResponseStatusException.class,
                () -> propertyController.updateProperty(10, new Property(), principal)
        );

        assertEquals(HttpStatus.FORBIDDEN, ex.getStatusCode());
        verify(propertyRepository, never()).save(any());
    }

    @Test
    @DisplayName("Should delete property when authenticated user is the owner")
    void deleteProperty_whenOwner_deletesById() {
        User owner = createUser(1, "owner@splendid.com");
        Property property = createProperty(10, "Condo", owner);

        when(propertyRepository.findPropertyWithLandlord(10)).thenReturn(property);
        when(principal.getName()).thenReturn("owner@splendid.com");
        when(userRepository.findByEmail("owner@splendid.com")).thenReturn(owner);

        assertDoesNotThrow(() -> propertyController.deleteProperty(10, principal));
        verify(propertyRepository, times(1)).deleteById(10);
    }

    @Test
    @DisplayName("Should throw NOT_FOUND when deleting a non-existent property")
    void deleteProperty_whenNotFound_throwsNotFound() {
        when(propertyRepository.findPropertyWithLandlord(77)).thenReturn(null);

        ResponseStatusException ex = assertThrows(
                ResponseStatusException.class,
                () -> propertyController.deleteProperty(77, principal)
        );

        assertEquals(HttpStatus.NOT_FOUND, ex.getStatusCode());
        verify(propertyRepository, never()).deleteById(anyInt());
    }

    @Test
    @DisplayName("Should throw FORBIDDEN when non-owner attempts to delete property")
    void deleteProperty_whenNotOwner_throwsForbidden() {
        User owner = createUser(1, "owner@splendid.com");
        User attacker = createUser(3, "other@splendid.com");
        Property property = createProperty(10, "Condo", owner);

        when(propertyRepository.findPropertyWithLandlord(10)).thenReturn(property);
        when(principal.getName()).thenReturn("other@splendid.com");
        when(userRepository.findByEmail("other@splendid.com")).thenReturn(attacker);

        ResponseStatusException ex = assertThrows(
                ResponseStatusException.class,
                () -> propertyController.deleteProperty(10, principal)
        );

        assertEquals(HttpStatus.FORBIDDEN, ex.getStatusCode());
        verify(propertyRepository, never()).deleteById(anyInt());
    }
}
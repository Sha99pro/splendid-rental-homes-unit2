
package com.splendid.splendid_rental_homes.repository;

import com.splendid.splendid_rental_homes.model.RentalApplication;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RentalApplicationRepository extends JpaRepository<RentalApplication, Integer> {

    List<RentalApplication> findByPropertyLandlordId(int landlordId);

    List<RentalApplication> findByApplicantId(int applicantId);

    boolean existsByPropertyIdAndApplicantIdAndStatusIn(
            int propertyId,
            int applicantId,
            List<String> statuses
    );
}

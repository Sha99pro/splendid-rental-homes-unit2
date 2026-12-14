
-- Splendid Rental Homes
-- Database initialization script

CREATE DATABASE IF NOT EXISTS splendid_rental_homes;

USE splendid_rental_homes;


-- 1. USER TABLE
-- Stores landlords and tenants.
CREATE TABLE `users` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `email` varchar(255) DEFAULT NULL,
  `first_name` varchar(255) DEFAULT NULL,
  `last_name` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `role` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK6dotkott2kjsp8vw4d0m25fb7` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=61 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci



-- 2. PROPERTY TABLE
-- Each property belongs to a landlord.
CREATE TABLE `properties` (
                              `id` int NOT NULL AUTO_INCREMENT,
                              `address` varchar(255) DEFAULT NULL,
                              `available` bit(1) NOT NULL,
                              `bathrooms` double NOT NULL,
                              `bedrooms` int NOT NULL,
                              `city` varchar(255) DEFAULT NULL,
                              `description` varchar(255) DEFAULT NULL,
                              `rent` double NOT NULL,
                              `state` varchar(255) DEFAULT NULL,
                              `zip_code` varchar(255) DEFAULT NULL,
                              `landlord_id` bigint DEFAULT NULL,
                              `property_type` varchar(255) DEFAULT NULL,
                              `square_feet` int DEFAULT NULL,
                              `amenities` varchar(255) DEFAULT NULL,
                              `application_fee` double NOT NULL,
                              `lease_term` varchar(255) DEFAULT NULL,
                              `security_deposit` double NOT NULL,
                              `title` varchar(255) DEFAULT NULL,
                              `contact_name` varchar(255) DEFAULT NULL,
                              `contact_email` varchar(255) DEFAULT NULL,
                              `contact_phone` varchar(255) DEFAULT NULL,
                              PRIMARY KEY (`id`),
                              KEY `FK3626x5e2voye7a2hx5703789x` (`landlord_id`),
                              CONSTRAINT `FK3626x5e2voye7a2hx5703789x` FOREIGN KEY (`landlord_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=63 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci


-- 3. PROPERTY IMAGE TABLE
-- One property can have multiple images.

CREATE TABLE `property_images` (
                                   `id` int NOT NULL AUTO_INCREMENT,
                                   `image_url` varchar(255) DEFAULT NULL,
                                   `property_id` int DEFAULT NULL,
                                   `image_name` varchar(255) DEFAULT NULL,
                                   `image_data` longblob,
                                   PRIMARY KEY (`id`),
                                   KEY `FKemw5i1cysiorfaxfba7tgtpiu` (`property_id`),
                                   CONSTRAINT `FKemw5i1cysiorfaxfba7tgtpiu` FOREIGN KEY (`property_id`) REFERENCES `properties` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=117 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci


-- 4. RENTAL APPLICATION TABLE
-- Each application belongs to a property and a tenant.

CREATE TABLE `rental_applications` (
                                       `id` int NOT NULL AUTO_INCREMENT,
                                       `active_application_key` int DEFAULT NULL,
                                       `application_details` json DEFAULT NULL,
                                       `current_address` varchar(255) DEFAULT NULL,
                                       `current_employer` varchar(255) DEFAULT NULL,
                                       `lease_length` int NOT NULL,
                                       `lease_start_date` date DEFAULT NULL,
                                       `message` varchar(255) DEFAULT NULL,
                                       `monthly_income` double NOT NULL,
                                       `status` varchar(255) DEFAULT NULL,
                                       `submitted_at` datetime(6) DEFAULT NULL,
                                       `applicant_id` int DEFAULT NULL,
                                       `property_id` int DEFAULT NULL,
                                       PRIMARY KEY (`id`),
                                       KEY `FKnfipl9n4qibj1krew2duvvakx` (`property_id`),
                                       CONSTRAINT `FKnfipl9n4qibj1krew2duvvakx` FOREIGN KEY (`property_id`) REFERENCES `properties` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=63 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci


-- Display the created tables.

SHOW TABLES;

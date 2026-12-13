# Splendid Rental Homes

## 1. Project Overview

Splendid Rental Homes is a full-stack rental property management application designed to help landlords manage rental properties and tenants find homes and submit rental applications.

Tenants can browse available properties, view property details and images, and submit rental applications. Landlords can manage their properties, upload and manage property images, review applications, and approve or reject applications.

The application uses React for the frontend, Java and Spring Boot for the backend, and MySQL for database management.

## 2. Project Goals

The main goals of this project are:

- Allow landlords to add, view, update, and delete rental properties.
- Store landlord and tenant information.
- Allow tenants to browse and search rental properties.
- Display property details and images.
- Allow tenants to submit rental applications.
- Prevent duplicate active applications for the same property.
- Allow landlords to review and manage rental applications.
- Allow tenants to view their application statuses.
- Store application information in a MySQL database.
- Implement authentication and role-based access.
- Create a responsive application for desktop, tablet, and mobile devices.

## 3. Main Features

### 3.1 User Registration and Login

The application supports landlord and tenant accounts.

Users can:

- Register an account.
- Log in using their credentials.
- Access application functionality based on their user role.
- Retrieve information about the currently authenticated user.

The backend uses Spring Security and HTTP Basic authentication to protect application endpoints.

### 3.2 Landlord Property Management

Landlords can manage their rental property listings.

Features include:

- Add new rental properties.
- View existing properties.
- Update property information.
- Delete property listings.
- View property availability.
- Associate properties with the correct landlord.
- Manage property images.

Property information includes:

- Property address
- City, state, and ZIP code
- Property type
- Monthly rent
- Bedrooms and bathrooms
- Square footage
- Amenities
- Security deposit
- Application fee
- Lease term
- Property description
- Property availability

### 3.3 Property Image Management

Landlords can manage images associated with their properties.

Features include:

- Upload property images.
- View uploaded images.
- Replace existing images.
- Delete property images.
- Associate multiple images with a property.

The `PropertyImage` entity stores image information, including the original image name and binary image data in MySQL.

### 3.4 Property Listings and Search

Tenants can browse available rental properties through the Properties page.

Features include:

- View available rental properties.
- Display property images.
- View monthly rent and property information.
- Filter properties by location.
- Filter by rent range.
- Filter by property type.
- Filter by bedrooms and bathrooms.
- Clear filters.

### 3.5 Property Details

The Property Details page displays information about an individual rental property.

Information includes:

- Property address and location.
- Monthly rent.
- Property type.
- Bedrooms and bathrooms.
- Square footage.
- Amenities.
- Security deposit.
- Application fee.
- Lease term.
- Property description.
- Property images.

Tenants can continue to the rental application form from the property details page.

Landlords can manage images for properties they own.

### 3.6 Rental Applications

Tenants can submit rental applications for properties they are interested in.

The application form collects information such as:

- Selected property.
- Personal information.
- Lease start date and lease length.
- Monthly income.
- Current employer.
- Current address.
- Household and occupant information.
- Rental history.
- Income sources.
- Vehicle information.
- Additional application details.
- Message to the landlord.
- Signature and cosigner information.

The frontend sends application information to the Spring Boot backend, which saves the application in MySQL.

Additional application form information is stored in the `applicationDetails` JSON field.

New applications receive a **Pending** status.

The backend also prevents duplicate active applications from the same tenant for the same property. Tenants can submit another application after a previous application is no longer active.

### 3.7 Tenant Dashboard

The Tenant Dashboard allows tenants to view their submitted rental applications.

It displays:

- Total number of applications.
- Number of approved applications.
- Number of pending applications.
- Property information.
- Application submission dates.
- Application statuses.

Tenants can view application details and check whether an application is Pending, Approved, or Rejected.

### 3.8 Landlord Dashboard

The Landlord Dashboard helps landlords manage their properties and review rental applications in one place.

It includes summary cards displaying:

- Total Properties.
- Available Properties.
- Total Applications.

The dashboard also includes two main sections.

**My Properties**

Displays the landlord's property listings and provides actions to:

- View property details.
- Edit property information.
- Delete a property.

**Recent Applications**

Displays rental applications submitted for the landlord's properties.

Landlords can:

- View tenant information.
- View the associated property.
- Review application statuses.
- Approve applications.
- Reject applications.

When an application status is changed, the backend saves the updated status in MySQL.

### 3.9 Application Status

Rental applications have three possible statuses:

- **Pending:** The landlord has not made a decision.
- **Approved:** The landlord has approved the application.
- **Rejected:** The landlord has rejected the application.

The updated status is displayed on the tenant and landlord dashboards.

## 4. Technologies Used

### Frontend

- **React:** Builds the application pages and components.
- **JavaScript:** Adds functionality and connects the frontend to the backend.
- **HTML:** Structures the page content.
- **CSS:** Styles the application and creates responsive layouts.
- **Vite:** Runs the React development server.
- **React Router:** Handles navigation between pages.
- **Fetch API:** Sends requests to the backend and receives responses.

### Backend

- **Java 21:** Backend programming language.
- **Spring Boot:** Builds the backend application.
- **Spring Web:** Creates REST API controllers.
- **Spring Data JPA:** Communicates with the database.
- **Hibernate:** Maps Java entities to database tables.
- **Spring Security:** Handles authentication and access control.

### Database

- **MySQL:** Stores users, properties, property images, and rental applications.

### Development and Testing Tools

- IntelliJ IDEA
- Visual Studio Code
- MySQL Workbench
- Postman
- Git
- GitHub

## 5. Application Architecture

This project follows a full-stack Model-View-Controller (MVC) approach.

### Frontend – React

The frontend is responsible for:

- Displaying application pages.
- Showing property listings and details.
- Collecting rental application information.
- Displaying landlord and tenant dashboards.
- Sending requests to the backend.
- Displaying information received from the backend.

### Backend – Spring Boot

The backend handles application requests and communicates with MySQL.

It includes:

- **Controllers:** Receive and handle HTTP requests.
- **Models (Entities):** Represent database information.
- **Repositories:** Retrieve, save, update, and delete database records.
- **DTOs:** Transfer information between the backend and frontend.
- **Services:** Handle application-related business logic where implemented.
- **Configuration:** Defines application settings, CORS, and security configuration.
- **Security:** Handles authentication and access control.

### Database – MySQL

MySQL stores the application's information so it can be retrieved and updated.

### How the Application Works

1. A tenant or landlord interacts with the React frontend.
2. React sends an HTTP request to the Spring Boot backend.
3. A backend controller receives the request.
4. The backend processes the request and uses repositories to communicate with MySQL.
5. MySQL stores or returns the requested information.
6. The backend sends a response to the frontend.
7. React displays the information or updated results.

## 6. Database Design

The application uses four main entities.

### 6.1 User

Stores information about landlords and tenants.

Fields include:

- First name
- Last name
- Email address
- Password
- Phone number
- User role

The user role identifies whether the account belongs to a landlord or tenant.

### 6.2 Property

Stores rental property information.

Fields include:

- Property address
- City
- State
- ZIP code
- Property type
- Monthly rent
- Bedrooms
- Bathrooms
- Square footage
- Amenities
- Security deposit
- Application fee
- Lease term
- Description
- Availability
- Associated landlord

Each property is connected to a landlord.

### 6.3 PropertyImage

Stores image information for rental properties.

The entity includes:

- Image ID
- Associated property
- Image name
- Image data

Image data is stored in the database as binary data. Each property can have multiple images.

### 6.4 RentalApplication

Stores information about rental applications submitted by tenants.

Fields include:

- Associated property
- Applicant
- Lease start date
- Lease length
- Monthly income
- Current employer
- Current address
- Additional application details
- Message to the landlord
- Application status
- Submission date

Additional application form information is stored in a JSON field.

### Database Relationships

The main relationships are:

- One landlord can have multiple properties.
- One property can have multiple images.
- One property can receive multiple rental applications.
- One tenant can submit multiple rental applications.

The dashboards retrieve and display information from these existing database entities. Separate dashboard tables are not needed in the database.

## 7. REST API Functionality

The Spring Boot backend provides REST API endpoints for communication with the React frontend.

Base URL:

`http://localhost:8080`

### 7.1 Authentication API

| HTTP Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Log in |
| GET | `/auth/current-user` | Retrieve the authenticated user's information |

### 7.2 Property API

| HTTP Method | Endpoint | Purpose |
|---|---|---|
| GET | `/properties` | Retrieve all properties |
| GET | `/properties/{id}` | Retrieve a property by ID |
| POST | `/properties` | Add a new property |
| PUT | `/properties/{id}` | Update property information |
| DELETE | `/properties/{id}` | Delete a property |

### 7.3 Property Image API

| HTTP Method | Endpoint | Purpose |
|---|---|---|
| GET | `/property-images` | Retrieve property images |
| POST | `/property-images` | Upload a property image |
| PUT | `/property-images/{id}` | Replace an existing image |
| GET | `/property-images/{id}/file` | Retrieve image data |
| DELETE | `/property-images/{id}` | Delete a property image |

### 7.4 Rental Application API

| HTTP Method | Endpoint | Purpose |
|---|---|---|
| GET | `/rental-applications` | Retrieve all applications |
| GET | `/rental-applications/{id}` | Retrieve an application by ID |
| GET | `/rental-applications/landlord/{landlordId}` | Retrieve applications for a landlord |
| GET | `/rental-applications/tenant/{applicantId}` | Retrieve applications for a tenant |
| POST | `/rental-applications` | Submit a rental application |
| PUT | `/rental-applications/{id}/status` | Update an application status |
| DELETE | `/rental-applications/{id}` | Delete a rental application |

Protected endpoints require the appropriate authentication and authorization.

## 8. Project Structure

The GitHub repository contains separate folders for the backend and frontend applications.

```text
splendid-rental-homes-unit2/
│
├── java-spring-boot-back-end-app/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/splendid/splendid_rental_homes/
│   │   │   │       ├── config/
│   │   │   │       ├── controller/
│   │   │   │       ├── dto/
│   │   │   │       ├── model/
│   │   │   │       ├── repository/
│   │   │   │       └── service/
│   │   │   │
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   │
│   │   └── test/
│   │
│   ├── pom.xml
│   └── ...
│
├── react-front-end-app/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── Data/
│   │   ├── App.jsx
│   │   └── ...
│   │
│   ├── package.json
│   └── vite.config.js
│
├── README.md
└── ...
```

The backend includes configuration, controllers, DTOs, models, repositories, and services. The frontend contains React components, pages, and application files.

## 9. Installation and Setup

### Prerequisites

Install the following tools:

- Java Development Kit (JDK) 21
- MySQL Server
- MySQL Workbench
- Node.js and npm
- IntelliJ IDEA
- Visual Studio Code
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/Sha99pro/splendid-rental-homes-unit2.git
```

Move into the project folder:

```bash
cd splendid-rental-homes-unit2
```

### Step 2: Create the MySQL Database

1. Open MySQL Workbench.
2. Connect to your local MySQL server.
3. Run:

```sql
CREATE DATABASE splendid_rental_homes;
```

The Spring Boot application uses Hibernate to create or update database tables based on the entity classes and the configured JPA settings.

### Step 3: Configure the Backend

1. Open IntelliJ IDEA.
2. Open the `java-spring-boot-back-end-app` folder.
3. Configure the database environment variables for the Spring Boot application.

Use the following values as a reference:

```properties
DB_URL=jdbc:mysql://localhost:3306/splendid_rental_homes
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
```

Replace the example values with your own MySQL credentials.

**Important:** A regular `.env` file is not automatically loaded by Spring Boot unless an additional configuration or tool is used. Make sure these variables are supplied through your configured environment-variable method, such as the IntelliJ run configuration or an installed environment-file integration.

4. Make sure MySQL Server is running.
5. Run `SplendidRentalHomesApplication.java` in IntelliJ IDEA.

The backend should start at:

`http://localhost:8080`

You can also run the backend from a Windows terminal:

```bash
cd java-spring-boot-back-end-app
.\mvnw.cmd spring-boot:run
```

### Step 4: Set Up the Frontend

1. Open Visual Studio Code.
2. Open the `react-front-end-app` folder.
3. Open the terminal.
4. Install the required packages:

```bash
npm install
```

5. Start the React development server:

```bash
npm run dev
```

6. Open the local URL displayed in the terminal. It is usually:

`http://localhost:5173`

### Step 5: Run the Full Application

Make sure all three are running:

- MySQL Server
- Spring Boot backend at `http://localhost:8080`
- React frontend at `http://localhost:5173`

The React frontend communicates with Spring Boot, and Spring Boot communicates with MySQL.

**Important:** Database credentials must remain private. Never upload real database usernames or passwords to GitHub. Keep `.env` and other files containing private credentials excluded from Git tracking. A `.env.example` file can be included with placeholder values for setup guidance.

## 10. Testing

The application was tested during development using Postman, MySQL Workbench, and the React frontend.

### Backend API Testing

Postman was used to test:

- User registration and login.
- Retrieving properties.
- Creating and updating properties.
- Deleting properties.
- Uploading and retrieving property images.
- Replacing and deleting property images.
- Submitting rental applications.
- Retrieving applications for landlords and tenants.
- Updating application statuses.
- Duplicate active application handling.
- Authentication and protected endpoint access.

### Database Testing

MySQL Workbench was used to:

- Check user records.
- Check property records.
- Verify property image records and stored image data.
- Verify rental applications.
- Verify application status changes.
- Check relationships between database records.

### Frontend Testing

The application was tested through the browser.

Testing included:

- Registering and logging in.
- Viewing property listings.
- Applying and clearing property filters.
- Opening individual property details.
- Viewing property images.
- Uploading, replacing, and deleting property images.
- Submitting rental applications.
- Viewing submitted applications on the Tenant Dashboard.
- Viewing properties and applications on the Landlord Dashboard.
- Testing the Approve and Reject actions.
- Checking that changes were saved in MySQL.
- Checking responsive layouts on different screen sizes.

The testing described above covers manual testing performed during development. Automated test coverage can be added as a future improvement.

## 11. Project Planning and Database Design

Project planning helped organize application requirements, features, and database relationships.

Planning and project management included:

- User stories to identify application requirements.
- A Kanban board to organize and track development tasks.
- An Entity Relationship Diagram (ERD) to plan the database structure.
- GitHub branches and pull requests to organize development work.

### Kanban Board

Project tasks and development progress were tracked using GitHub Projects.

[View Splendid Rental Homes Project Board](https://github.com/users/Sha99pro/projects/2/views/1)

### Entity Relationship Diagram (ERD)

The database design was created using dbdiagram.io.

[View Splendid Rental Homes ERD](https://dbdiagram.io/d/Splendid-Rental-ERD-diagram-6b04d0754af980b2fb65da08)

### Wireframe

The application wireframe was used during the planning and design process.

[View Splendid Rental Homes Wireframe](https://miro.com/app/board/uXjVHyjqppU=/?share_link_id=863235376971)

## 12. Git and GitHub Workflow

Git and GitHub were used to manage the project and track development progress.

The workflow included:

- Creating feature branches from the main branch.
- Working on individual features in separate branches.
- Saving progress with meaningful Git commits.
- Pushing feature branches to GitHub.
- Creating pull requests for completed features.
- Reviewing changes before merging.
- Merging completed features into the main branch.
- Pulling the latest changes into the local main branch.

This workflow helped organize development and track completed features.

## 13. Current Limitations

Some areas can still be improved:

- Separate landlord and tenant profile pages for viewing and updating personal information are not yet implemented.
- Some dashboard and application requests may still use test user IDs and can be improved to consistently use authenticated user information.
- Additional form validation and error handling can be added.
- More testing can be performed with different landlord and tenant accounts.

## 14. Future Improvements

Possible future improvements include:

- Landlord and tenant profile pages.
- Allow users to update their personal information.
- Use authenticated user information throughout all dashboard features.
- Add messaging between landlords and tenants.
- Allow tenants to save favorite properties.
- Add more advanced property search and filtering options.
- Improve property image galleries.
- Add more rental management features.
- Expand automated testing.
- Deploy the application so users can access it online.

## 15. Learning Experience

Working on Splendid Rental Homes provided practical experience building a full-stack application using React, Java, Spring Boot, and MySQL.

During this project, I practiced how to:

- Build frontend pages using React components.
- Create REST APIs using Spring Boot.
- Connect React to a backend using the Fetch API.
- Store and retrieve information using MySQL.
- Create relationships between database entities.
- Use repositories to work with database records.
- Use DTOs to transfer information between the backend and frontend.
- Implement authentication and role-based access.
- Upload and manage property images.
- Store additional application information as JSON.
- Test API endpoints using Postman.
- Check database records using MySQL Workbench.
- Use Git and GitHub to manage code changes and pull requests.
- Find and fix problems while connecting the frontend, backend, and database.

This project helped me gain hands-on experience developing, testing, and maintaining a full-stack application.
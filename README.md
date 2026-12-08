# Splendid Rental Homes

## 1. Project Overview

Splendid Rental Homes is a full-stack rental property management application designed to make it easier for landlords to manage their rental properties and for tenants to find homes and submit rental applications.

Tenants can browse available rental properties, view property details and pictures, and submit rental applications. Landlords can view their properties, review rental applications, and approve or reject applications.

The application uses React for the frontend, Java and Spring Boot for the backend, and MySQL to store application information.

The main purpose of this project is to bring property management and rental applications together in one application.

## 2. Project Goals

The main goals of this project are:

- Allow landlords to manage their rental properties.
- Store landlord and tenant information.
- Allow tenants to browse available rental properties.
- Display property details and images.
- Provide search and filter options for rental properties.
- Allow tenants to submit rental applications.
- Allow landlords to review submitted applications.
- Allow landlords to approve or reject rental applications.
- Allow tenants to view their application statuses.
- Store application information in a MySQL database.
- Create a responsive application that can be viewed on desktop, tablet, and mobile devices.

## 3. Main Features

### 3.1 Landlord Profile

The application includes a User model to store landlord information.

Landlord information includes:

- First name
- Last name
- Email address
- Phone number
- User role

Each landlord can be associated with multiple rental properties through the database.

The landlord profile information is stored in the database. Separate pages for viewing and updating profile information are planned for future development.

### 3.2 Landlord Property Management

Landlords need a way to manage their rental properties.

The property management functionality includes:

- Add new rental properties.
- View existing properties.
- Update property information.
- Delete property listings.
- View property availability.
- Associate properties with the correct landlord.
- View rental applications submitted for their properties.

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
- Property images
- Property availability

The backend provides REST API endpoints for creating, viewing, updating, and deleting property records.

The current Landlord Dashboard displays the landlord's properties and rental applications.

### 3.3 Tenant Profile

The application includes a User model that also stores tenant information.

Tenant information includes:

- First name
- Last name
- Email address
- Phone number
- User role

Tenant records are associated with rental applications so the application can identify which tenant submitted each application.

Separate pages for tenants to view and update their personal profile information are planned for future development.

### 3.4 Property Listings and Search

Tenants can browse available rental properties through the Properties page.

The property listing features include:

- Display available rental properties.
- View property addresses and basic information.
- Display property images.
- View monthly rent, bedrooms, and bathrooms.
- Filter properties by location.
- Filter properties by rent range.
- Filter properties by property type.
- Filter properties by number of bedrooms and bathrooms.
- Clear filters to view the listings again.

### 3.5 Property Details

Tenants can open an individual property to view more information.

The Property Details page displays information such as:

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

Tenants can also continue to the rental application form for the selected property.

### 3.6 Rental Applications

Tenants can submit rental applications for properties they are interested in.

The application form collects information such as:

- Selected property.
- Lease start date.
- Lease length.
- Monthly income.
- Current employer.
- Current address.
- Additional application details.
- Message to the landlord.

When an application is submitted, the React frontend sends the information to the Spring Boot backend. The backend saves the application in the MySQL database.

New rental applications are assigned a Pending status.

### 3.7 Tenant Dashboard

The Tenant Dashboard allows tenants to view their submitted rental applications.

It displays:

- Property address.
- Application submission date.
- Application status.
- Total number of applications.
- Number of approved applications.
- Number of pending applications.

Tenants can check whether an application is Pending, Approved, or Rejected.

### 3.8 Landlord Dashboard

The Landlord Dashboard allows landlords to view their rental property and application information.

It displays:

- Total number of properties.
- Number of available rental properties.
- Total number of rental applications.
- Applicant information.
- Property information.
- Application statuses.

Landlords can review pending applications and choose to:

- Approve an application.
- Reject an application.

When a landlord updates an application status, the change is sent to the backend and saved in the MySQL database.

### 3.9 Application Status

Rental applications have three possible statuses:

- **Pending:** The tenant has submitted an application, and the landlord has not made a decision yet.
- **Approved:** The landlord has approved the application.
- **Rejected:** The landlord has rejected the application.

The updated status is displayed on the tenant and landlord dashboards.

## 4. Technologies Used

### Frontend

- **React:** Used to build the pages and components of the application.
- **JavaScript:** Used to add functionality and connect the frontend to the backend.
- **HTML:** Used to organize the content on the web pages.
- **CSS:** Used to style the application and create responsive layouts.
- **Vite:** Used to run the React application during development.
- **React Router:** Used to navigate between application pages.
- **Fetch API:** Used to send requests and receive information from the backend.

### Backend

- **Java 21:** Used as the programming language for the backend.
- **Spring Boot:** Used to build the backend application and REST APIs.
- **Spring Web:** Used to create REST controllers and handle HTTP requests.
- **Spring Data JPA:** Used to communicate with the database.
- **Hibernate:** Used to connect Java objects with database tables.

### Database

- **MySQL:** Used to store user information, properties, property images, and rental applications.

### Development Tools

- **IntelliJ IDEA:** Used for backend development.
- **Visual Studio Code:** Used for frontend development.
- **MySQL Workbench:** Used to create and manage the database and check stored information.
- **Postman:** Used to test backend API endpoints.
- **Git:** Used to track code changes.
- **GitHub:** Used to store the project code and manage branches and pull requests.

## 5. Application Architecture

This project follows a full-stack Model-View-Controller (MVC) approach.

The application has three main parts.

### Frontend – React

The frontend is what users see and interact with.

It is responsible for:

- Displaying application pages.
- Showing property listings and details.
- Collecting rental application information.
- Displaying landlord and tenant dashboards.
- Sending requests to the backend using the Fetch API.
- Displaying information received from the backend.

### Backend – Spring Boot

The backend handles application requests and communicates with the database.

It includes:

- **Controllers:** Receive and handle requests from the frontend.
- **Models (Entities):** Represent the information stored in the database.
- **Repositories:** Help retrieve, save, update, and delete database records.
- **DTOs:** Help transfer information between the backend and frontend.

### Database – MySQL

MySQL stores the application's information so it can be retrieved and updated when needed.

### How the Application Works

1. A tenant or landlord interacts with the React frontend.
2. React sends a request to the Spring Boot backend.
3. A backend controller receives the request.
4. The backend uses repository classes to communicate with MySQL.
5. MySQL stores or returns the requested information.
6. The backend sends a response to the frontend.
7. React displays the updated information.

## 6. Database Design

The application uses MySQL with four main entities.

### 6.1 User

The User entity stores information about landlords and tenants.

It includes information such as:

- First name
- Last name
- Email address
- Password
- Phone number
- User role

The user role identifies whether the user is a landlord or tenant.

### 6.2 Property

The Property entity stores rental property information.

It includes:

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

The PropertyImage entity stores image information for rental properties.

Each property image is associated with a property. This allows a property to have multiple images.

### 6.4 RentalApplication

The RentalApplication entity stores information about applications submitted by tenants.

It includes:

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

Each rental application is connected to a property and a tenant.

### Database Relationships

The main relationships are:

- One landlord can have multiple properties.
- One property can have multiple images.
- One property can receive multiple rental applications.
- One tenant can submit multiple rental applications.

These relationships help organize the information and connect landlords, tenants, properties, images, and applications.

## 7. REST API Functionality

The Spring Boot backend provides REST API endpoints to communicate with the React frontend.

The frontend uses JavaScript `fetch()` requests to send and receive information.

### 7.1 Property API

Base URL:

`http://localhost:8080/properties`

| HTTP Method | Endpoint | Purpose |
|---|---|---|
| GET | `/properties` | Retrieve all properties |
| GET | `/properties/{id}` | Retrieve a property by ID |
| POST | `/properties` | Add a new property |
| PUT | `/properties/{id}` | Update property information |
| DELETE | `/properties/{id}` | Delete a property |

### 7.2 Rental Application API

Base URL:

`http://localhost:8080/rental-applications`

| HTTP Method | Endpoint | Purpose |
|---|---|---|
| GET | `/rental-applications` | Retrieve all applications |
| GET | `/rental-applications/{id}` | Retrieve an application by ID |
| GET | `/rental-applications/landlord/{landlordId}` | Retrieve applications for a landlord |
| GET | `/rental-applications/tenant/{applicantId}` | Retrieve applications for a tenant |
| POST | `/rental-applications` | Submit a rental application |
| PUT | `/rental-applications/{id}/status` | Update an application status |
| DELETE | `/rental-applications/{id}` | Delete a rental application |

## 8. Project Structure

The GitHub repository contains separate folders for the backend and frontend applications.

```text
splendid-rental-homes-unit2/
│
├── java-spring-boot-back-end-app/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/splendid/splendid_rental_homes/
│   │       │       ├── controller/
│   │       │       ├── model/
│   │       │       ├── repository/
│   │       │       └── ...
│   │       │
│   │       └── resources/
│   │           └── application.properties
│   │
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
└── README.md
```

## 9. Installation and Setup

Follow these steps to run the application on your computer.

### Prerequisites

Make sure you have the following installed:

- Java Development Kit (JDK) 21
- MySQL Server
- MySQL Workbench
- Node.js and npm
- IntelliJ IDEA
- Visual Studio Code
- Git

### Step 1: Clone the Repository

Open a terminal and run:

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
3. Create the database using this SQL command:

```sql
CREATE DATABASE splendid_rental_homes;
```

4. Make sure the database has been created successfully.

The Spring Boot application uses Hibernate with `ddl-auto=update` to create or update the database tables based on the entity classes when the backend starts.

### Step 3: Set Up the Backend

1. Open IntelliJ IDEA.
2. Open the `java-spring-boot-back-end-app` folder.
3. Create a file named `.env` in the backend project root folder.
4. Add your MySQL connection information:

```properties
DB_URL=jdbc:mysql://localhost:3306/splendid_rental_homes
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
```

5. Replace the example username and password with your own MySQL credentials.
6. Make sure MySQL Server is running.
7. Run the `SplendidRentalHomesApplication.java` main class in IntelliJ IDEA.

The backend should start at:

`http://localhost:8080`

You can also start the backend from a Windows terminal:

```bash
cd java-spring-boot-back-end-app
.\mvnw.cmd spring-boot:run
```

### Step 4: Set Up the Frontend

1. Open Visual Studio Code.
2. Open the `react-front-end-app` folder.
3. Open the terminal in that folder.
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

The React frontend communicates with the Spring Boot backend, and the backend communicates with MySQL.

**Important:** The `.env` file contains private database credentials. Never upload your real database username or password to GitHub. Keep the `.env` file excluded from Git tracking.

## 10. Testing

I tested the application during development using Postman, MySQL Workbench, and the React frontend.

### Backend Testing

Postman was used to test backend API endpoints, including:

- Retrieving all properties.
- Retrieving property details.
- Creating and updating property records.
- Deleting property records.
- Retrieving rental applications.
- Submitting rental applications.
- Retrieving applications for landlords and tenants.
- Updating rental application statuses.

### Database Testing

MySQL Workbench was used to:

- Check property records.
- Check landlord and tenant information.
- Verify that rental applications were saved.
- Verify application status changes.
- Check relationships between database records.

### Frontend Testing

The application was tested through the browser.

Testing included:

- Viewing property listings.
- Applying property filters.
- Clearing property filters.
- Opening individual property details.
- Viewing property images.
- Submitting rental applications.
- Checking that applications were saved in MySQL.
- Viewing submitted applications on the Tenant Dashboard.
- Viewing properties and applications on the Landlord Dashboard.
- Testing the Approve and Reject buttons.
- Checking that application status changes were saved in the database.
- Checking responsive layouts on different screen sizes as pages were developed.

## 11. Project Planning and Design

Project planning helped organize the features and database structure before and during development.

The planning work included user stories, a Kanban board, wireframes, and an Entity Relationship Diagram.

### Wireframes

Miro was used to plan the layout and design of the application pages.

[View Splendid Rental Homes Wireframes](https://miro.com/app/board/uXjVHyjqppU=/?share_link_id=165990357235)

### Entity Relationship Diagram (ERD)

The database design was created using dbdiagram.io.

The ERD shows the main database entities, their fields, and how they are connected.

[View Splendid Rental Homes ERD](https://dbdiagram.io/d/Splendid-Rental-ERD-diagram-6b04d0754af980b2fb65da08)

## 12. Git and GitHub Workflow

Git and GitHub were used to manage the project and track changes during development.

The development process included:

- Creating feature branches from the main branch.
- Working on individual features in separate branches.
- Saving progress with meaningful Git commits.
- Pushing feature branches to GitHub.
- Creating pull requests for completed features.
- Reviewing changes before merging.
- Merging completed features into the main branch.
- Pulling the latest changes into the local main branch.

This workflow helped organize the project and keep track of development progress.

## 13. Current Limitations

Some parts of the application still need additional development.

- User registration and login are not yet fully connected to backend authentication.
- Secure password handling and role-based authorization still need to be implemented.
- Some frontend dashboard and application requests currently use test user IDs.
- Separate landlord and tenant profile pages for viewing and updating personal information are not yet implemented.
- Additional form validation and error handling can be added.

## 14. Future Improvements

Some features I would like to add in the future include:

- Secure user registration and login.
- Role-based access for landlords and tenants.
- Landlord and tenant profile pages.
- Allow users to update their personal information.
- Replace temporary test user IDs with authenticated user information.
- Add messaging between landlords and tenants.
- Allow tenants to save their favorite properties.
- Add more advanced property search and filtering options.
- Improve property image galleries.
- Add more rental management features.
- Deploy the application so users can access it online.

## 15. Learning Experience

Working on Splendid Rental Homes helped me practice building a full-stack application using React, Java, Spring Boot, and MySQL.

During this project, I learned how to:

- Build frontend pages using React components.
- Create backend REST APIs using Spring Boot.
- Connect React to a backend using the Fetch API.
- Store and retrieve information using MySQL.
- Create relationships between database entities.
- Use repositories to work with database records.
- Use DTOs to transfer information between the frontend and backend.
- Test API endpoints using Postman.
- Check database records using MySQL Workbench.
- Use Git and GitHub to manage project changes and pull requests.
- Find and fix problems while connecting the frontend, backend, and database.

This project gave me practical experience in developing and testing a full-stack application.
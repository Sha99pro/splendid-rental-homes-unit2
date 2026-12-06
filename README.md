# Splendid Rental Homes

Splendid Rental Homes is a full-stack rental property management application designed to help landlords manage their rental properties and tenants submit rental applications. Landlords can add, view, update, and delete property listings, while tenants can browse available properties and submit applications. The application also allows landlords to review submitted applications and update their application statuses.

## Technologies Used

### Frontend
- React
- JavaScript
- HTML
- CSS
- Vite

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL

### Tools
- IntelliJ IDEA
- Visual Studio Code
- MySQL Workbench
- Postman
- Git and GitHub

## Installation and Setup

### Prerequisites
Make sure you have the following installed:
- Java 21
- MySQL
- Node.js and npm
- IntelliJ IDEA
- Visual Studio Code

### Backend Setup (Spring Boot)

1. Open the `java-spring-boot-back-end-app` folder in IntelliJ IDEA.
2. Configure your MySQL database connection in `src/main/resources/application.properties`.
3. Make sure your MySQL server is running.
4. Run the `SplendidRentalHomesApplication.java` main class.

The Spring Boot backend will start on `http://localhost:8080`.

You can also run the backend from a terminal:

```bash
cd java-spring-boot-back-end-app
./mvnw spring-boot:run
```

### Frontend Setup (React)

1. Open the `react-front-end-app` folder in Visual Studio Code.
2. Open the terminal and install the dependencies:

```bash
npm install
```

3. Start the React development server:

```bash
npm run dev
```

4. Open the local URL displayed in the terminal (usually `http://localhost:5173`).

**Note:** Keep the backend and frontend running in separate terminals. Do not commit database passwords or other sensitive credentials to GitHub.

## Project Planning

### Wireframes
https://miro.com/app/board/uXjVHyjqppU=/?share_link_id=165990357235

### Entity Relationship Diagram (ERD)
https://dbdiagram.io/d/Splendid-Rental-ERD-diagram-6b04d0754af980b2fb65da08

## Future Improvements
- Add secure user authentication and role-based authorization.
- Implement messaging between landlords and tenants.
- Allow tenants to save favorite properties.
- Add advanced property search and filtering options.
- Improve property image galleries.
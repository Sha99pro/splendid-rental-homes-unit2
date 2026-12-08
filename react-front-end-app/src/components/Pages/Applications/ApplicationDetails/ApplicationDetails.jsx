import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import "./ApplicationDetails.css";

export default function ApplicationDetails() {
  const { id } = useParams();

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function getApplicationDetails() {
      try {
        const response = await fetch(
          `http://localhost:8080/rental-applications/${id}`,
        );

        if (!response.ok) {
          setErrorMessage("Application not found.");
          return;
        }

        const data = await response.json();

        setApplication(data);
      } catch (error) {
        setErrorMessage("Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    getApplicationDetails();
  }, [id]);

  if (loading) {
    return (
      <main className="application-details">
        <h1>Loading Application...</h1>
      </main>
    );
  }

  if (errorMessage) {
    return (
      <main className="application-details">
        <h1>{errorMessage}</h1>

        <Link to="/landlord-dashboard" className="back-button">
          Back to Dashboard
        </Link>
      </main>
    );
  }

  return (
    <main className="application-details">
      <h1>Application Details</h1>

      <section>
        <h2>Property Information</h2>
        <p>Application ID: {application.id}</p>
        <p>Property ID: {application.propertyId}</p>
        <p>Property Address: {application.propertyAddress}</p>
      </section>

      <section>
        <h2>Applicant Information</h2>
        <p>First Name: {application.applicantFirstName}</p>
        <p>Last Name: {application.applicantLastName}</p>
        <p>Email: {application.applicantEmail}</p>
        <p>Applicant ID: {application.applicantId}</p>
        <p>Current Address: {application.currentAddress}</p>
        <p>Employer: {application.currentEmployer}</p>
        <p>Monthly Income: ${application.monthlyIncome}</p>
      </section>

      <section>
        <h2>Lease Information</h2>
        <p>Lease Start Date: {application.leaseStartDate}</p>
        <p>Lease Length: {application.leaseLength} months</p>
      </section>

      <section>
        <h2>Additional Information</h2>
        <p>Message: {application.message}</p>
        <p>
          Household Size:{" "}
          {JSON.parse(application.applicationDetails).householdSize}
        </p>
        <p>Submitted At: {application.submittedAt}</p>
      </section>

      <section className="application-status">
        <h2>Application Status</h2>
        <p>
          Status: <strong>{application.status}</strong>
        </p>
      </section>

      <Link to="/landlord-dashboard" className="back-button">
        Back to Dashboard
      </Link>
    </main>
  );
}

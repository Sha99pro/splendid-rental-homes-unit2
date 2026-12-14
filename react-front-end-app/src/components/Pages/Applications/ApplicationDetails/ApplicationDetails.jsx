import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import "./ApplicationDetails.css";

export default function ApplicationDetails() {
  const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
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

  // Read the additional information saved as JSON
  let details = {};

  try {
    details = application.applicationDetails
      ? JSON.parse(application.applicationDetails)
      : {};
  } catch (error) {
    details = {};
  }

  // Get the different application sections
  const personal = details.personalDetails || {};
  const property = details.propertyDetails || {};
  const occupants = (details.occupants || []).filter(
    (person) => person.name || person.birthDate || person.relationship,
  );
  const rental = details.rentalHistory || {};
  const employment = details.employmentHistory || {};
  const otherIncome = details.otherIncomeSources || [];
  const emergency = details.emergencyContact || {};
  const vehicles = details.vehicles || [];
  const otherInfo = details.otherInformation || {};
  const agreement = details.agreement || {};
  const coSigner = details.coSigner || {};

  const showValue = (value) => value || "Not provided";

  return (
    <main className="application-details">
      <h1>Application Details</h1>
      {/* PROPERTY INFORMATION */}
      <section>
        <h2>Property Information</h2>
        <p>Application ID: {application.id}</p>
        <p>Property ID: {application.propertyId}</p>
        <p>Property Address: {application.propertyAddress?.trim()}</p>
        <p>Monthly Rent: ${showValue(property.monthlyRent)}</p>
      </section>
      {/* APPLICANT INFORMATION */}
      <section>
        <h2>Applicant Information</h2>
        <p>
          First Name:{" "}
          {showValue(personal.firstName || application.applicantFirstName)}
        </p>
        <p>
          Last Name:{" "}
          {showValue(personal.lastName || application.applicantLastName)}
        </p>
        <p>Email: {showValue(personal.email || application.applicantEmail)}</p>
        <p>Applicant ID: {application.applicantId}</p>
        <p>Date of Birth: {showValue(personal.dateOfBirth)}</p>
        <p>Phone: {showValue(personal.phone)}</p>
        <p>Employer Phone: {showValue(personal.employerPhone)}</p>
        <p>Current Address: {showValue(application.currentAddress)}</p>
        <p>Employer: {showValue(application.currentEmployer)}</p>
        <p>Monthly Income: ${application.monthlyIncome}</p>
      </section>
      {/* LEASE INFORMATION */}
      <section>
        <h2>Lease Information</h2>
        <p>Lease Start Date: {application.leaseStartDate}</p>
        <p>Lease Length: {application.leaseLength} months</p>
      </section>
      {/* OCCUPANTS */}
      <section>
        <h2>Occupants</h2>
        <p>Household Size: {occupants.length}</p>

        {occupants.map((person, index) => (
          <div key={index}>
            <h3>Occupant {index + 1}</h3>
            <p>Name: {showValue(person.name)}</p>
            <p>Date of Birth: {showValue(person.birthDate)}</p>
            <p>Relationship: {showValue(person.relationship)}</p>
          </div>
        ))}
      </section>
      {/* RENTAL HISTORY */}
      <section>
        <h2>Rental History</h2>

        {["current", "previous1", "previous2"].map((period) => {
          const history = rental[period];

          if (!history) return null;

          return (
            <div key={period}>
              <h3>
                {period === "current"
                  ? "Current Residence"
                  : period === "previous1"
                    ? "Previous Residence 1"
                    : "Previous Residence 2"}
              </h3>
              <p>Address: {showValue(history.address)}</p>
              <p>City, State, ZIP: {showValue(history.cityStateZip)}</p>
              <p>Duration: {showValue(history.duration)}</p>
              <p>Manager Name: {showValue(history.managerName)}</p>
              <p>Manager Phone: {showValue(history.managerPhone)}</p>
            </div>
          );
        })}
      </section>
      {/* EMPLOYMENT HISTORY */}
      <section>
        <h2>Employment History</h2>

        {["current", "previous1", "previous2"].map((period) => {
          const job = employment[period];

          if (!job) return null;

          return (
            <div key={period}>
              <h3>
                {period === "current"
                  ? "Current Employment"
                  : period === "previous1"
                    ? "Previous Employment 1"
                    : "Previous Employment 2"}
              </h3>
              <p>Employer: {showValue(job.employer)}</p>
              <p>Position: {showValue(job.position)}</p>
              <p>Employment From: {showValue(job.employmentFrom)}</p>
              <p>Employment To: {showValue(job.employmentTo)}</p>
              <p>Monthly Income: {showValue(job.monthlyIncome)}</p>
              <p>Supervisor: {showValue(job.supervisor)}</p>
              <p>Supervisor Phone: {showValue(job.supervisorPhone)}</p>
              <p>Employer Address: {showValue(job.employerAddress)}</p>
            </div>
          );
        })}
      </section>
      {/* OTHER INCOME SOURCES */}
      <section>
        <h2>Other Income Sources</h2>

        {otherIncome
          .filter((income) =>
            Object.values(income).some((value) => value.trim() !== ""),
          )
          .map((income, index) => (
            <div key={index}>
              <h3>Income Source {index + 1}</h3>
              <p>Type: {showValue(income.type)}</p>
              <p>Monthly Income: {showValue(income.monthlyIncome)}</p>
              <p>Provider: {showValue(income.provider)}</p>
              <p>Address: {showValue(income.address)}</p>
              <p>Phone: {showValue(income.phone)}</p>
            </div>
          ))}
      </section>
      {/* EMERGENCY CONTACT */}
      <section>
        <h2>Emergency Contact</h2>
        <p>Name: {showValue(emergency.name)}</p>
        <p>Phone: {showValue(emergency.phone)}</p>
        <p>Relationship: {showValue(emergency.relationship)}</p>
        <p>Address: {showValue(emergency.address)}</p>
      </section>
      {/* VEHICLES */}
      <section>
        <h2>Vehicles</h2>

        {vehicles
          .filter((vehicle) =>
            Object.values(vehicle).some((value) => value.trim() !== ""),
          )
          .map((vehicle, index) => (
            <div key={index}>
              <h3>Vehicle {index + 1}</h3>
              <p>Make and Model: {showValue(vehicle.makeModel)}</p>
              <p>Year: {showValue(vehicle.year)}</p>
              <p>Color: {showValue(vehicle.color)}</p>
              <p>License Plate: {showValue(vehicle.plate)}</p>
              <p>State: {showValue(vehicle.state)}</p>
            </div>
          ))}
      </section>
      {/* OTHER INFORMATION */}
      <section>
        <h2>Other Information</h2>
        <p>Previously Evicted: {showValue(otherInfo.evicted)}</p>
        <p>Eviction Details: {showValue(otherInfo.evictionDetails)}</p>
        <p>Criminal Conviction: {showValue(otherInfo.convicted)}</p>
        <p>Conviction Details: {showValue(otherInfo.convictionDetails)}</p>
        <p>Bankruptcy: {showValue(otherInfo.bankruptcy)}</p>
        <p>Bankruptcy Details: {showValue(otherInfo.bankruptcyDetails)}</p>
        <p>Do You Smoke?: {showValue(otherInfo.smoke)}</p>
        <p>Pets: {showValue(otherInfo.pets)}</p>
        <p>Pet Details: {showValue(otherInfo.petDetails)}</p>
        <p>
          How Did You Hear About Us?:{" "}
          {showValue(otherInfo.howDidYouHearAboutUs)}
        </p>
      </section>
      {/* APPLICANT AGREEMENT */}
      <section>
        <h2>Applicant Agreement</h2>
        <p>Applicant Signature: {showValue(agreement.applicantSignature)}</p>
        <p>Signature Date: {showValue(agreement.applicantSignatureDate)}</p>
      </section>
      {/* CO-SIGNER */}
      <section>
        <h2>Co-Signer Information</h2>
        <p>Full Name: {showValue(coSigner.fullName)}</p>
        <p>Unit Applied For: {showValue(coSigner.unitAppliedFor)}</p>
        <p>Signature: {showValue(coSigner.signature)}</p>
        <p>Signature Date: {showValue(coSigner.signatureDate)}</p>
      </section>
      {/* ADDITIONAL INFORMATION */}
      <section>
        <h2>Additional Information</h2>
        <p>Message: {showValue(application.message)}</p>
        <p>Submitted At: {application.submittedAt}</p>
      </section>
      {/* APPLICATION STATUS */}
      <section className="application-status">
        <h2>Application Status</h2>
        <p>
          Status: <strong>{application.status}</strong>
        </p>
      </section>

      {/* Get the logged-in user's details */}
      <Link
        to={
          loggedInUser?.role === "TENANT"
            ? "/tenant-dashboard"
            : "/landlord-dashboard"
        }
        className="back-button"
      >
        Back to Dashboard
      </Link>
    </main>
  );
}

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./LandlordDashboard.css";

export default function LandlordDashboard() {
  const [applications, setApplications] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/rental-applications/landlord/5")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load applications");
        }
        return response.json();
      })
      .then((data) => {
        setApplications(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading applications:", error);
        setError("Unable to load applications. Please try again.");
        setLoading(false);
      });

      // Fetch landlord properties
      fetch("http://localhost:8080/properties")
        .then((response) => {
          if (!response.ok) {
            throw new Error("Failed to load properties");
          }
          return response.json();
        })
        .then((data) => {
          const landlordProperties = data.filter(
            (property) => property.landlordId === 5,
          );

          setProperties(landlordProperties);
        })
        .catch((error) => {
          console.error("Error loading properties:", error);
        });
    }, []);

  async function updateApplicationStatus(applicationId, newStatus) {
    try {
      const response = await fetch(
        `http://localhost:8080/rental-applications/${applicationId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: newStatus }),
        },
      );
      if (!response.ok) {
        throw new Error("Failed to update application status");
      }

      const updatedApplication = await response.json();
      setApplications((previousApplications) =>
        previousApplications.map((application) =>
          application.id === applicationId
            ? { ...application, status: updatedApplication.status }
            : application,
        ),
      );
    } catch (error) {
      console.error("Status update error:", error);
      alert("Could not update application status. Please try again.");
    }
  }

  return (
    <div className="landlord-dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Welcome back, Landlord!</h1>
          <p>Manage your rental properties and applications here.</p>
        </div>

        <Link to="/add-property" className="add-property-button">
          +Add Property
        </Link>
      </div>

      <div className="summary-cards">
        <div className="summary-card">
          <h3>Total Properties</h3>
          <p>{properties.length}</p>
        </div>

        <div className="summary-card">
          <h3>Available Rentals</h3>
          <p>{properties.filter((property) => property.available).length}</p>
        </div>

        <div className="summary-card">
          <h3>Applications</h3>
          <p>{applications.length}</p>
        </div>
      </div>

      <section>
        <h2>Recent Applications</h2>

        {loading && <p>Loading applications...</p>}

        {error && <p className="error-message">{error}</p>}

        {!loading && !error && applications.length === 0 && (
          <p>No applications received yet.</p>
        )}

        {!loading && !error && applications.length > 0 && (
          <table className="landlord-dashboard table">
            <thead>
              <tr>
                <th>Applicant</th>
                <th>Date</th>
                <th>Status</th>
                <th>Property</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {applications.map((application) => (
                <tr key={application.id}>
                  <td>
                    {application.applicantFirstName}{" "}
                    {application.applicantLastName}
                  </td>
                  <td>
                    {new Date(application.submittedAt).toLocaleDateString()}
                  </td>
                  <td>{application.status}</td>
                  <td>{application.propertyAddress}</td>
                  <td>
                    <Link to={`/application-details/${application.id}`}>
                      View Application
                    </Link>

                    {application.status === "Pending" && (
                      <div>
                        <button
                          onClick={() =>
                            updateApplicationStatus(application.id, "Approved")
                          }
                        >
                          {" "}
                          Approve{" "}
                        </button>
                        <button
                          onClick={() =>
                            updateApplicationStatus(application.id, "Rejected")
                          }
                        >
                          {" "}
                          Reject{" "}
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <div>
        <h3>Your Properties</h3>
        <p>View and manage your rental properties.</p>
        <Link to="/properties" className="view-all">
          View Properties
        </Link>
      </div>
    </div>
  );
}

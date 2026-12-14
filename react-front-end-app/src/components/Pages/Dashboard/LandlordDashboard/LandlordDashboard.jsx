import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./LandlordDashboard.css";

export default function LandlordDashboard() {
  // Get the logged-in landlord's details from sessionStorage.
  const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));

  const [applications, setApplications] = useState([]);
  const [successMessage, setSuccessMessage] = useState("");
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Check whether a landlord is logged in.
    if (!loggedInUser || loggedInUser.role !== "LANDLORD") {
      setError("Please log in with your landlord account.");
      setLoading(false);
      return;
    }

    // Fetch applications using the logged-in landlord's ID.
    fetch(
      `http://localhost:8080/rental-applications/landlord/${loggedInUser.id}`,
    )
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
        // Show only properties belonging to the logged-in landlord.
        const landlordProperties = data.filter(
          (property) => property.landlordId === loggedInUser.id,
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
    }
  }

  // Delete a property
  async function deleteProperty(propertyId) {
    setError("");

    try {
      const response = await fetch(
        `http://localhost:8080/properties/${propertyId}`,
        {
          method: "DELETE",
          headers: {
            // Send login credentials to verify the landlord.
            Authorization: sessionStorage.getItem("authHeader"),
          },
        },
      );

      if (!response.ok) {
        throw new Error("Failed to delete property.");
      }

      setProperties((previousProperties) =>
        previousProperties.filter((property) => property.id !== propertyId),
      );

      setSuccessMessage("Property deleted successfully!");
    } catch (error) {
      console.error("Delete property error:", error);
      setError("Could not delete property. Please try again.");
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

      {successMessage && <p className="success-message">{successMessage}</p>}

      {error && <p className="error-message">{error}</p>}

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
          <div className="table-container">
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
                    <td>
                      <span
                        className={
                          application.status === "Approved"
                            ? "approved-badge"
                            : application.status === "Pending"
                              ? "pending-badge"
                              : "rejected-badge"
                        }
                      >
                        {application.status}
                      </span>
                    </td>
                    <td>{application.propertyAddress}</td>
                    <td>
                      <Link to={`/application-details/${application.id}`}>
                        View Application
                      </Link>

                      {application.status === "Pending" && (
                        <div className="application-actions">
                          <button
                            onClick={() =>
                              updateApplicationStatus(
                                application.id,
                                "Approved",
                              )
                            }
                          >
                            {" "}
                            Approve{" "}
                          </button>
                          <button
                            onClick={() =>
                              updateApplicationStatus(
                                application.id,
                                "Rejected",
                              )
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
          </div>
        )}
      </section>

      {/* Your Properties Section */}
      <section className="your-properties">
        <h2>Your Properties</h2>
        <p>View and manage your rental properties.</p>

        {properties.length === 0 ? (
          <p>No properties added yet.</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Property Title</th>
                  <th>Address</th>
                  <th>Rent</th>
                  <th>Availability</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {properties.map((property) => (
                  <tr key={property.id}>
                    <td>{property.title}</td>

                    <td>
                      {property.address}, {property.city}
                    </td>

                    <td>${property.rent}</td>

                    <td>
                      {property.available ? "Available" : "Not Available"}
                    </td>

                    <td>
                      {/* View Property */}
                      <Link to={`/properties/${property.id}`}>View</Link>

                      {" | "}

                      {/* Edit Property */}
                      <Link
                        to={`/landlord-update-property-view/${property.id}`}
                      >
                        Edit
                      </Link>

                      {" | "}

                      {/* Delete Property */}
                      <button
                        type="button"
                        onClick={() => deleteProperty(property.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

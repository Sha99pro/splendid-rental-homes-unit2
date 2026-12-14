import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./TenantDashboard.css";

export default function TenantDashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Get the logged-in user's details from sessionStorage.
    const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));

    // Check whether a tenant is logged in.
    if (!loggedInUser || loggedInUser.role !== "TENANT") {
      setError("Please log in with your tenant account.");
      setLoading(false);
      return;
    }

    // Fetch applications using the logged-in tenant's ID.
    fetch(`http://localhost:8080/rental-applications/tenant/${loggedInUser.id}`)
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
        setError("Unable to load your applications. Please try again.");
        setLoading(false);
      });
  }, []);

  const approvedCount = applications.filter(
    (application) => application.status === "Approved",
  ).length;

  const pendingCount = applications.filter(
    (application) => application.status === "Pending",
  ).length;

  return (
    <div className="tenant-dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Tenant Dashboard</h1>
          <p>Welcome back!</p>
        </div>
      </div>

      <div className="summary-cards">
        <div className="summary-card">
          <h3>Approved</h3>
          <p>{approvedCount}</p>
        </div>

        <div className="summary-card">
          <h3>Pending</h3>
          <p>{pendingCount}</p>
        </div>

        <div className="summary-card">
          <h3>Applications</h3>
          <p>{applications.length}</p>
        </div>
      </div>

      <section className="dashboard-section">
        <h2>My Applications</h2>

        {loading && <p>Loading your applications...</p>}

        {error && <p className="error-message">{error}</p>}

        {!loading && !error && applications.length === 0 && (
          <p>You have not submitted any applications yet.</p>
        )}

        {!loading && !error && applications.length > 0 && (
          <table className="tenant-dashboard-table">
            <thead>
              <tr>
                <th>PROPERTY</th>
                <th>APPLIED ON</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {applications.map((application) => (
                <tr key={application.id}>
                  <td>{application.propertyAddress}</td>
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
                    <Link
                      to={`/application-details/${application.id}`}
                      className="view-details-link"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section>
        <Link to="/properties">Browse Properties</Link>
      </section>

      <section className="help-section">
        <h2>Need help with a property?</h2>
        <Link to="/contact">
          <button>Contact Landlord</button>
        </Link>
      </section>
    </div>
  );
}

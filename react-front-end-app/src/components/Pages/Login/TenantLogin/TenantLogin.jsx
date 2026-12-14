import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./TenantLogin.css";

export default function TenantLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  // Handle login form submission.
  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    if (!email || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    try {
      // Send email and password to Spring Boot.
      const response = await fetch("http://localhost:8080/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      // Check whether the email or password is incorrect.
      if (response.status === 401) {
        setMessage("Invalid email or password.");
        return;
      }

      if (!response.ok) {
        setMessage("Login failed. Please try again.");
        return;
      }

      // Get the user details returned by Spring Boot.
      const user = await response.json();

      // Check whether this account belongs to a tenant.
      if (user.role !== "TENANT") {
        setMessage("This account is not a tenant account.");
        return;
      }

      // Save the logged-in user's details in sessionStorage.
      sessionStorage.setItem("loggedInUser", JSON.stringify(user));

      // Navigate to the tenant dashboard.
      navigate("/tenant-dashboard");
    } catch (error) {
      setMessage("Unable to connect to the server. Please try again.");
    }
  }

  return (
    <main className="tenant-login">
      <h1>Tenant Login</h1>
      <p>Sign in to manage your rental applications</p>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            required
          />
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            minLength="6"
            required
          />
        </div>

        <button type="submit">Login</button>
      </form>

      <p>
        New to Splendid Rental Homes?
        <Link to="/signup">Create an account</Link>
      </p>

      {/* Display login error messages. */}
      {message && <p>{message}</p>}
    </main>
  );
}

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./LandlordLogin.css";

export default function LandlordLogin() {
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

      // Check whether this account belongs to a landlord.
      if (user.role !== "LANDLORD") {
        setMessage("This is not a landlord account.");
        return;
      }

      // Save the logged-in user's details in sessionStorage.
      sessionStorage.setItem("loggedInUser", JSON.stringify(user));

      // Store the email and password as a Basic Auth header for protected API requests.
      // sessionStorage keeps it only for the current browser tab session.
      sessionStorage.setItem(
        "authHeader",
        "Basic " + btoa(email + ":" + password),
      );

      // Navigate to the landlord dashboard.
      navigate("/landlord-dashboard");
    } catch (error) {
      setMessage("Unable to connect to the server. Please try again.");
    }
  }

  return (
    <div className="landlord-login">
      <h1>Landlord Login</h1>
      <p>Sign in to manage your rental properties</p>

      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email"
          required
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter your password"
          required
        />

        <button type="submit">Login</button>
      </form>

      <p>
        New to Splendid Rental Homes?
        <Link to="/signup">Create an account</Link>
      </p>

      {/* Display login error messages. */}
      {message && <p>{message}</p>}
    </div>
  );
}

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./signup.css";

export default function Signup() {
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("");

  const navigate = useNavigate();

  // Handle form submission.
  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    // Check whether all fields are filled.
    if (!name || !email || !password || !confirmPassword || !phone || !role) {
      setMessage("Please fill all the details");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    // Separate the full name into first name and last name.
    const nameParts = name.trim().split(" ");
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(" ");

    // Prepare the registration details for Spring Boot.
    const userDetails = {
      firstName: firstName,
      lastName: lastName,
      email: email,
      password: password,
      phone: phone,
      role: role.toUpperCase(),
    };

    try {
      // Send registration details to the backend.
      const response = await fetch("http://localhost:8080/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userDetails),
      });

      // Check whether this email is already registered.
      if (response.status === 409) {
        setMessage("This email is already registered. Please log in.");
        return;
      }

      if (!response.ok) {
        setMessage("Registration failed. Please try again.");
        return;
      }

      // Display a success message.
      setMessage("Account created successfully! Please log in.");

      // Navigate to the login page based on the selected role.
      if (role === "tenant") {
        navigate("/tenant-login");
      } else {
        navigate("/landlord-login");
      }
    } catch (error) {
      setMessage("Unable to connect to the server. Please try again.");
    }
  }

  return (
    <div className="signup">
      <h1>SIGNUP</h1>
      <p>Create your Splendid Rental Homes account</p>

      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter your Full Name"
          required
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email"
          required
        />

        <label>Phone</label>
        <input
          type="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          placeholder="Enter your phone number"
          required
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          minLength="6"
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter your password"
          required
        />

        <label>Confirm Password</label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          placeholder="Enter the password again"
          required
        />

        <p>I am a:</p>

        <div>
          <label>
            <input
              type="radio"
              name="role"
              value="tenant"
              onChange={(event) => setRole(event.target.value)}
            />
            TENANT
          </label>

          <label>
            <input
              type="radio"
              name="role"
              value="landlord"
              onChange={(event) => setRole(event.target.value)}
            />
            LANDLORD
          </label>
        </div>

        <button type="submit">Create Account</button>
      </form>

      {/* Display registration messages. */}
      {message && <p>{message}</p>}

      <p>Already have an account?</p>
      <Link to="/tenant-login">Tenant Login</Link>
      {"|"}
      <Link to="/landlord-login">Landlord Login</Link>
    </div>
  );
}

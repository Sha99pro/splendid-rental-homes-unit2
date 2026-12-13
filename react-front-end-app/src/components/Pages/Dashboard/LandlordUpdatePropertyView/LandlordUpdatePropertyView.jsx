import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./LandlordUpdatePropertyView.css";

export default function LandlordUpdatePropertyView() {
  const { id } = useParams();

  // Store property details
  const [property, setProperty] = useState(null);

  // Store the edited values
  const [title, setTitle] = useState("");
  const [rent, setRent] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [bathrooms, setBathrooms] = useState("");
  const [description, setDescription] = useState("");
  const [squareFeet, setSquareFeet] = useState("");
  const [securityDeposit, setSecurityDeposit] = useState("");
  const [applicationFee, setApplicationFee] = useState("");
  const [leaseTerm, setLeaseTerm] = useState("");
  const [amenities, setAmenities] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [available, setAvailable] = useState(true);

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Get property details from the backend
  useEffect(() => {
    fetch(`http://localhost:8080/properties/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Property not found.");
        }

        return response.json();
      })
      .then((data) => {
        setProperty(data);

        setTitle(data.title || "");
        setRent(data.rent || "");
        setAddress(data.address || "");
        setCity(data.city || "");
        setState(data.state || "");
        setZipCode(data.zipCode || "");
        setPropertyType(data.propertyType || "");
        setBedrooms(data.bedrooms || "");
        setBathrooms(data.bathrooms || "");
        setDescription(data.description || "");
        setSquareFeet(data.squareFeet || "");
        setSecurityDeposit(data.securityDeposit || "");
        setApplicationFee(data.applicationFee || "");
        setLeaseTerm(data.leaseTerm || "");
        setAmenities(data.amenities || "");
        setContactName(data.contactName || "");
        setContactEmail(data.contactEmail || "");
        setContactPhone(data.contactPhone || "");
        setAvailable(data.available);
      })
      .catch((error) => {
        console.error("Error loading property:", error);
        setError("Unable to load property details.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  // Save the updated property
  async function handleSave() {
    setError("");
    setSuccessMessage("");

    const updatedProperty = {
      title: title,
      rent: Number(rent),
      address: address,
      city: city,
      state: state,
      zipCode: zipCode,
      propertyType: propertyType,
      bedrooms: Number(bedrooms),
      bathrooms: Number(bathrooms),
      description: description,
      squareFeet: squareFeet ? Number(squareFeet) : null,
      securityDeposit: Number(securityDeposit || 0),
      applicationFee: Number(applicationFee || 0),
      leaseTerm: leaseTerm,
      amenities: amenities,
      contactName: contactName,
      contactEmail: contactEmail,
      contactPhone: contactPhone,
      available: available,
      landlord: {
        id: property.landlordId,
      },
    };


    try {
      const response = await fetch(`http://localhost:8080/properties/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",

          // Send login credentials to verify the landlord.
          Authorization: sessionStorage.getItem("authHeader"),
        },
        body: JSON.stringify(updatedProperty),
      });

      if (!response.ok) {
        throw new Error("Unable to update property.");
      }

      const updatedData = await response.json();

      setProperty(updatedData);
      setSuccessMessage("Property updated successfully!");
      setIsEditing(false);
    } catch (error) {
      console.error("Update property error:", error);
      setError("Could not update property. Please try again.");
    }
  }

  if (loading) {
    return <p>Loading property details...</p>;
  }

  if (!property) {
    return (
      <main>
        <h2>Property not found.</h2>
        <Link to="/landlord-dashboard">Back to Dashboard</Link>
      </main>
    );
  }

  return (
    <main className="update-property">
      <Link to="/landlord-dashboard" className="back-button">
        Back to Dashboard
      </Link>

      <h1>Update Property</h1>

      {successMessage && <p className="success-message">{successMessage}</p>}

      {error && <p className="error-message">{error}</p>}

      {/* Property Title */}
      <section>
        <h2>Property Title</h2>
        {isEditing ? (
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        ) : (
          <p>{title}</p>
        )}
      </section>

      {/* Property Address */}
      <section>
        <h2>Property Address</h2>
        {isEditing ? (
          <>
            <input
              type="text"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              placeholder="Address"
            />

            <input
              type="text"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder="City"
            />

            <input
              type="text"
              value={state}
              onChange={(event) => setState(event.target.value)}
              placeholder="State"
            />

            <input
              type="text"
              value={zipCode}
              onChange={(event) => setZipCode(event.target.value)}
              placeholder="ZIP Code"
            />
          </>
        ) : (
          <p>
            {address}, {city}, {state} {zipCode}
          </p>
        )}
      </section>

      {/* Property Information */}
      <section className="property-information">
        <h2>Property Information</h2>

        <p>
          <strong>Property Type:</strong>
          {isEditing ? (
            <input
              type="text"
              value={propertyType}
              onChange={(event) => setPropertyType(event.target.value)}
            />
          ) : (
            propertyType
          )}
        </p>

        <p>
          <strong>Rent:</strong>
          {isEditing ? (
            <input
              type="number"
              value={rent}
              onChange={(event) => setRent(event.target.value)}
            />
          ) : (
            `$${rent}`
          )}
        </p>

        <p>
          <strong>Bedrooms:</strong>
          {isEditing ? (
            <input
              type="number"
              value={bedrooms}
              onChange={(event) => setBedrooms(event.target.value)}
            />
          ) : (
            bedrooms
          )}
        </p>

        <p>
          <strong>Bathrooms:</strong>
          {isEditing ? (
            <input
              type="number"
              step="0.5"
              value={bathrooms}
              onChange={(event) => setBathrooms(event.target.value)}
            />
          ) : (
            bathrooms
          )}
        </p>

        <p>
          <strong>Square Feet:</strong>
          {isEditing ? (
            <input
              type="number"
              value={squareFeet}
              onChange={(event) => setSquareFeet(event.target.value)}
            />
          ) : (
            squareFeet
          )}
        </p>

        <p>
          <strong>Security Deposit:</strong>
          {isEditing ? (
            <input
              type="number"
              value={securityDeposit}
              onChange={(event) => setSecurityDeposit(event.target.value)}
            />
          ) : (
            `$${securityDeposit}`
          )}
        </p>

        <p>
          <strong>Application Fee:</strong>
          {isEditing ? (
            <input
              type="number"
              value={applicationFee}
              onChange={(event) => setApplicationFee(event.target.value)}
            />
          ) : (
            `$${applicationFee}`
          )}
        </p>

        <p>
          <strong>Lease Term:</strong>
          {isEditing ? (
            <input
              type="text"
              value={leaseTerm}
              onChange={(event) => setLeaseTerm(event.target.value)}
            />
          ) : (
            leaseTerm
          )}
        </p>

        <p>
          <strong>Availability:</strong>
          {isEditing ? (
            <select
              value={String(available)}
              onChange={(event) => setAvailable(event.target.value === "true")}
            >
              <option value="true">Available</option>
              <option value="false">Not Available</option>
            </select>
          ) : available ? (
            "Available"
          ) : (
            "Not Available"
          )}
        </p>
      </section>

      {/* Description */}
      <section className="property-description">
        <h2>About This Property</h2>

        {isEditing ? (
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        ) : (
          <p>{description}</p>
        )}
      </section>

      {/* Amenities */}
      <section className="property-amenities">
        <h2>Amenities</h2>

        {isEditing ? (
          <textarea
            value={amenities}
            onChange={(event) => setAmenities(event.target.value)}
          />
        ) : (
          <p>{amenities}</p>
        )}
      </section>

      {/* Contact Landlord */}
      <section className="property-contact">
        <h2>Contact Landlord</h2>

        <p>
          <strong>Name:</strong>
          {isEditing ? (
            <input
              type="text"
              value={contactName}
              onChange={(event) => setContactName(event.target.value)}
              placeholder="Enter contact name"
            />
          ) : (
            contactName
          )}
        </p>

        <p>
          <strong>Email:</strong>
          {isEditing ? (
            <input
              type="email"
              value={contactEmail}
              onChange={(event) => setContactEmail(event.target.value)}
              placeholder="Enter contact email"
            />
          ) : (
            contactEmail
          )}
        </p>

        <p>
          <strong>Phone:</strong>
          {isEditing ? (
            <input
              type="tel"
              value={contactPhone}
              onChange={(event) => setContactPhone(event.target.value)}
              placeholder="Enter contact phone"
            />
          ) : (
            contactPhone
          )}
        </p>
      </section>

      {/* Property Images */}
      <section>
        <h2>Property Pictures</h2>

        <p>View the property images on the property details page.</p>

        <Link to={`/properties/${id}`}>View Property Images</Link>
      </section>

      {/* Update and Save Buttons */}
      <div className="update-buttons">
        {isEditing ? (
          <button type="button" onClick={handleSave}>
            Save Changes
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setSuccessMessage("");
              setIsEditing(true);
            }}
          >
            Update Property
          </button>
        )}

        <Link to="/landlord-dashboard">Back to Dashboard</Link>
      </div>
    </main>
  );
}

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./AddProperty.css";

export default function AddProperty() {
  // Get the logged-in landlord's details from sessionStorage.
  const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));

  const [formData, setFormData] = useState({
    title: "",
    address: "",
    city: "",
    state: "MO",
    zipCode: "",
    propertyType: "",
    squareFeet: "",
    bedrooms: "",
    bathrooms: "",
    rent: "",
    securityDeposit: "",
    applicationFee: "",
    leaseTerm: "",
    amenities: "",
    description: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    available: true,
  });

  // Store the image files selected from the computer.
  const [selectedImages, setSelectedImages] = useState([]);
  // Store preview URLs for the selected images.
  const [imagePreviews, setImagePreviews] = useState([]);

  // Create image previews whenever selectedImages changes.
  useEffect(() => {
    const previewUrls = selectedImages.map((image) =>
      URL.createObjectURL(image),
    );

    setImagePreviews(previewUrls);

    // Clean up preview URLs when images change or the component closes.
    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [selectedImages]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    // Check whether a landlord is logged in.
    if (!loggedInUser || loggedInUser.role !== "LANDLORD") {
      setError("Please log in with your landlord account.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const propertyData = {
        ...formData,
        squareFeet: formData.squareFeet ? Number(formData.squareFeet) : null,
        bedrooms: Number(formData.bedrooms),
        bathrooms: Number(formData.bathrooms),
        rent: Number(formData.rent),
        securityDeposit: Number(formData.securityDeposit || 0),
        applicationFee: Number(formData.applicationFee || 0),
        landlord: {
          id: loggedInUser.id,
        },
      };

      const response = await fetch("http://localhost:8080/properties", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",

          // Send login credentials to verify the landlord.
          Authorization: sessionStorage.getItem("authHeader"),
        },
        body: JSON.stringify(propertyData),
      });

      if (!response.ok) {
        throw new Error("Unable to save property details.");
      }

      const savedProperty = await response.json();

      // Upload selected image files after the property is created.
      for (const image of selectedImages) {
        // FormData sends the actual image file to Spring Boot.
        const imageFormData = new FormData();

        imageFormData.append("propertyId", savedProperty.id);
        imageFormData.append("image", image);

        const imageResponse = await fetch(
          "http://localhost:8080/property-images",
          {
            method: "POST",
            headers: {
              // Verify the logged-in landlord.
              Authorization: sessionStorage.getItem("authHeader"),
            },
            body: imageFormData,
          },
        );

        if (!imageResponse.ok) {
          throw new Error(
            "Property was saved, but one or more images could not be uploaded.",
          );
        }
      }

      setSuccess("Property added successfully!");
      setFormData({
        title: "",
        address: "",
        city: "",
        state: "MO",
        zipCode: "",
        propertyType: "",
        squareFeet: "",
        bedrooms: "",
        bathrooms: "",
        rent: "",
        securityDeposit: "",
        applicationFee: "",
        leaseTerm: "",
        amenities: "",
        description: "",
        contactName: "",
        contactEmail: "",
        contactPhone: "",
        available: true,
      });
      setSelectedImages([]);
    } catch (error) {
      console.error("Add property error:", error);
      setError(error.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="add-property">
      <h1>ADD PROPERTY</h1>

      {success && (
        <p className="success-message">
          {success}
          <br />
          <Link to="/landlord-dashboard">Return to Dashboard</Link>
        </p>
      )}

      {error && <p className="error-message">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>Property Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter the home title"
          required
        />

        <label>Property Address</label>
        <input
          type="text"
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="Enter address"
          required
        />

        <label>City</label>
        <input
          type="text"
          name="city"
          value={formData.city}
          onChange={handleChange}
          placeholder="Enter city"
          required
        />

        <label>State</label>
        <input
          type="text"
          name="state"
          value={formData.state}
          onChange={handleChange}
          required
        />

        <label>ZIP Code</label>
        <input
          type="text"
          name="zipCode"
          value={formData.zipCode}
          onChange={handleChange}
          placeholder="Enter ZIP code"
          required
        />

        <label>Property Type</label>
        <select
          name="propertyType"
          value={formData.propertyType}
          onChange={handleChange}
          required
        >
          <option value="">Select Property Type</option>
          <option value="Single-family home">Single Family Home</option>
          <option value="Apartment">Apartment</option>
          <option value="Condo">Condo</option>
          <option value="Townhome">Townhome</option>
        </select>

        <label>Square Feet</label>
        <input
          type="number"
          name="squareFeet"
          value={formData.squareFeet}
          onChange={handleChange}
          placeholder="Enter square feet"
        />

        <label>Bedrooms</label>
        <select
          name="bedrooms"
          value={formData.bedrooms}
          onChange={handleChange}
          required
        >
          <option value="">Select Bedrooms</option>
          {[1, 2, 3, 4, 5, 6].map((number) => (
            <option key={number} value={number}>
              {number}
            </option>
          ))}
        </select>

        <label>Bathrooms</label>
        <select
          name="bathrooms"
          value={formData.bathrooms}
          onChange={handleChange}
          required
        >
          <option value="">Select Bathrooms</option>
          {[1, 1.5, 2, 2.5, 3, 3.5, 4].map((number) => (
            <option key={number} value={number}>
              {number}
            </option>
          ))}
        </select>

        <label>Rent Amount</label>
        <input
          type="number"
          name="rent"
          value={formData.rent}
          onChange={handleChange}
          placeholder="1600"
          required
        />

        <label>Security Deposit</label>
        <input
          type="number"
          name="securityDeposit"
          value={formData.securityDeposit}
          onChange={handleChange}
        />

        <label>Application Fee</label>
        <input
          type="number"
          name="applicationFee"
          value={formData.applicationFee}
          onChange={handleChange}
        />

        <label>Lease Term</label>
        <input
          type="text"
          name="leaseTerm"
          value={formData.leaseTerm}
          onChange={handleChange}
          placeholder="12 months"
        />

        <label>Amenities</label>
        <textarea
          name="amenities"
          value={formData.amenities}
          onChange={handleChange}
          placeholder="Parking, Garage, Dishwasher"
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Write the property description here..."
          required
        />

        <h2>Contact Information</h2>

        <label>Contact Name</label>
        <input
          type="text"
          name="contactName"
          value={formData.contactName}
          onChange={handleChange}
          placeholder="Enter contact name"
        />

        <label>Contact Email</label>
        <input
          type="email"
          name="contactEmail"
          value={formData.contactEmail}
          onChange={handleChange}
          placeholder="Enter contact email"
        />

        <label>Contact Phone</label>
        <input
          type="tel"
          name="contactPhone"
          value={formData.contactPhone}
          onChange={handleChange}
          placeholder="Enter contact phone"
        />

        <div className="image-upload-section">
          <label className="image-upload-label">Upload Property Images</label>

          <input
            className="image-upload-input"
            type="file"
            accept="image/*"
            multiple
            onChange={(event) => {
              const newImages = Array.from(event.target.files);

              setSelectedImages((previousImages) => [
                ...previousImages,
                ...newImages,
              ]);

              event.target.value = "";
            }}
          />

          <p className="image-count">
            {selectedImages.length} image(s) selected
          </p>

          <div className="image-preview-grid">
            {selectedImages.map((image, index) => (
              <div
                className="image-preview-card"
                key={`${image.name}-${index}`}
              >
                <img
                  src={imagePreviews[index]}
                  alt={image.name}
                  className="image-preview"
                />

                <p>{image.name}</p>

                <button
                  type="button"
                  className="remove-image-button"
                  onClick={() =>
                    setSelectedImages((previousImages) =>
                      previousImages.filter(
                        (_, imageIndex) => imageIndex !== index,
                      ),
                    )
                  }
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        <label>Availability</label>
        <select
          name="available"
          value={String(formData.available)}
          onChange={(event) =>
            setFormData((previousData) => ({
              ...previousData,
              available: event.target.value === "true",
            }))
          }
        >
          <option value="true">Available</option>
          <option value="false">Not Available</option>
        </select>

        <div>
          <button type="submit" disabled={loading}>
            {loading ? "SAVING..." : "SAVE PROPERTY"}
          </button>

          <Link to="/landlord-dashboard">
            <button type="button">CANCEL</button>
          </Link>
        </div>
      </form>
    </div>
  );
}

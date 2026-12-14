import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./PropertyDetails.css";

export default function PropertyDetails() {
  // Get the logged-in user's details.
  const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));

  // Check whether the logged-in user is a landlord.
  const isLandlord = loggedInUser?.role === "LANDLORD";

  const { id } = useParams();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingImageId, setEditingImageId] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [newImage, setNewImage] = useState(null);

  // Get the correct image address for old and newly uploaded images.
  function getImageUrl(image) {
    // New images are loaded from the Spring Boot backend.
    if (image.imageName) {
      return `http://localhost:8080/property-images/${image.id}/file`;
    }

    // Keep existing online image URLs working.
    if (image.imageUrl?.startsWith("http")) {
      return image.imageUrl;
    }

    // Load older images saved in the frontend public folder.
    return `${import.meta.env.BASE_URL}${image.imageUrl?.replace(/^\/+/, "")}`;
  }

  /* DELETING IMAGE */
  async function handleDeleteImage(imageId) {
    try {
      const response = await fetch(
        `http://localhost:8080/property-images/${imageId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",

            // Send login credentials to verify the landlord.
            Authorization: sessionStorage.getItem("authHeader"),
          },
        },
      );

      if (!response.ok) {
        throw new Error("Unable to delete image");
      }

      setProperty({
        ...property,
        images: property.images.filter((image) => image.id !== imageId),
      });
    } catch (error) {
      console.error(error);
    }
  }

  /* ADDING IMAGE */
  // Add a new image to the property.
  async function handleAddImage() {
    if (!newImage) return;

    try {
      const imageFormData = new FormData();
      imageFormData.append("propertyId", property.id);
      imageFormData.append("image", newImage);

      const response = await fetch("http://localhost:8080/property-images", {
        method: "POST",
        headers: {
          Authorization: sessionStorage.getItem("authHeader"),
        },
        body: imageFormData,
      });

      if (!response.ok) {
        throw new Error("Unable to add image.");
      }

      const savedImage = await response.json();

      setProperty({
        ...property,
        images: [...property.images, savedImage],
      });

      setNewImage(null);
    } catch (error) {
      console.error(error);
    }
  }

  // Replace an existing image with a new image file.
  async function handleUpdateImage(imageId) {
    if (!selectedImage) return;

    try {
      const imageFormData = new FormData();
      imageFormData.append("propertyId", property.id);
      imageFormData.append("image", selectedImage);

      const response = await fetch(
        `http://localhost:8080/property-images/${imageId}`,
        {
          method: "PUT",
          headers: {
            Authorization: sessionStorage.getItem("authHeader"),
          },
          body: imageFormData,
        },
      );

      if (!response.ok) {
        throw new Error("Unable to update image.");
      }

      const updatedImage = await response.json();

      setProperty({
        ...property,
        images: property.images.map((image) =>
          image.id === imageId ? updatedImage : image,
        ),
      });

      setEditingImageId(null);
      setSelectedImage(null);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    fetch(`http://localhost:8080/properties/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Property not found");
        }
        return response.json();
      })
      .then(async (data) => {
        const imageResponse = await fetch(
          `http://localhost:8080/property-images/property/${id}`,
        );

        if (!imageResponse.ok) {
          throw new Error("Unable to load property images");
        }

        const images = await imageResponse.json();

        setProperty({
          ...data,
          images: images,
        });
      })
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p>Loading property details...</p>;
  }

  if (error || !property) {
    return (
      <main>
        <h2>{error || "The property you are searching for was not found."}</h2>
        <Link to="/properties">Back to properties</Link>
      </main>
    );
  }

  return (
    <main className="property-details-page">
      {/*Main Image*/}
      <div className="main-property-image">
        <img
          src={
            property.images?.[0]
              ? getImageUrl(property.images[0])
              : `${import.meta.env.BASE_URL}images/house1/1.jpg`
          }
          alt={property.title || property.address}
        />
      </div>

      <section className="property-information">
        <h1>{property.title || property.address}</h1>

        <p>
          {property.address}, {property.city}, {property.state}{" "}
          {property.zipCode}
        </p>

        <p>
          <strong>
            {"$"}
            {property.rent} / month
          </strong>
        </p>

        <p>
          {property.propertyType} | {property.squareFeet} sqft
        </p>

        <p>
          {property.bedrooms} Bedrooms | {property.bathrooms} Bathrooms
        </p>

        <p>{property.available ? "Available" : "Not Available"}</p>
      </section>

      <div>
        <h2>About this property</h2>
        <p>{property.description}</p>
      </div>

      <section className="property-amenities">
        <h2>Amenities</h2>
        <ul>
          {(property.amenities || "")
            .split(",")
            .filter((amenity) => amenity.trim() !== "")
            .map((amenity, index) => (
              <li key={index}>{amenity.trim()}</li>
            ))}
        </ul>
      </section>

      {/*Property-gallery*/}
      <section>
        <h2>Property Pictures</h2>

        {isLandlord && (
          <div>
            <input
              type="file"
              accept="image/*"
              onChange={(event) => setNewImage(event.target.files[0])}
            />

            <button onClick={handleAddImage} disabled={!newImage}>
              Add Image
            </button>
          </div>
        )}

        <div className="gallery-grid">
          {property.images.map((image) => (
            <div key={image.id}>
              <img src={getImageUrl(image)} alt={property.title} />

              {isLandlord && (
                <>
                  <button
                    onClick={() => {
                      setEditingImageId(image.id);
                      setUpdatedImageUrl(image.imageUrl);
                    }}
                  >
                    Edit Image
                  </button>

                  {editingImageId === image.id && (
                    <div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(event) =>
                          setSelectedImage(event.target.files[0])
                        }
                      />

                      <button
                        onClick={() => handleUpdateImage(image.id)}
                        disabled={!selectedImage}
                      >
                        Save Image
                      </button>

                      <button onClick={() => setEditingImageId(null)}>
                        Cancel
                      </button>
                    </div>
                  )}

                  <button onClick={() => handleDeleteImage(image.id)}>
                    Delete Image
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      <section>
        <Link className="apply-now" to={`/application-form/${property.id}`}>
          APPLY NOW
        </Link>{" "}
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <Link className="schedule-tour" to={`/schedule-tour/${property.id}`}>
          SCHEDULE A TOUR
        </Link>
      </section>

      {/* Contact Landlord*/}
      <section className="landlord-contact">
        <h2> Contact landlord</h2>
        <p>
          <strong>Name: </strong>
          {property.contactName}
        </p>
        <p>
          <strong>Email: </strong>
          {property.contactEmail}
        </p>
        <p>
          <strong>Ph# </strong>
          {property.contactPhone}
        </p>
      </section>

      {/* Rental info */}
      <section className="rental-information">
        <p>
          <strong>Security Deposit: </strong>
          {"$"}
          {property.securityDeposit}
        </p>

        <p>
          <strong>Application Fee: </strong>
          {"$"}
          {property.applicationFee}
        </p>

        <p>
          <strong>Lease Term: </strong>
          {property.leaseTerm}
        </p>
      </section>

      <Link className="back-to-properties" to="/properties">
        Back to Properties
      </Link>
    </main>
  );
}

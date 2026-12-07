import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./PropertyDetails.css";

export default function PropertyDetails() {
  const { id } = useParams();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
          images: images.map((image) => image.imageUrl),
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
            property.images?.[0] ||
            `${import.meta.env.BASE_URL}images/house1/1.jpg`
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

        <div className="gallery-grid">
          {property.images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`${property.title} ${index + 1}`}
            />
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
          {property.landlordFirstName} {property.landlordLastName}
        </p>
        <p>
          <strong>Email: </strong>
          {property.landlordEmail}
        </p>
        <p>
          <strong>Ph# </strong>
          {property.landlordPhone || "Not provided"}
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

/* eslint-disable react-refresh/only-export-components */
import { useEffect, useState } from "react";
import PropertyCard from "../PropertyCard/PropertyCard";
import "./Properties.css";

export const properties = [
  {
    id: 1,
    title: "Single Family Home",
    city: "O'fallon, MO",
    address: "115 Cobble Rd O'fallon, MO 63366",
    rent: 1850,
    type: "Townhome",
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1450,
    images: [
      `${import.meta.env.BASE_URL}images/house1/1.jpg`,
      `${import.meta.env.BASE_URL}images/house1/2.jpg`,
      `${import.meta.env.BASE_URL}images/house1/3.jpg`,
      `${import.meta.env.BASE_URL}images/house1/4.jpg`,
      `${import.meta.env.BASE_URL}images/house1/5.jpg`,
      `${import.meta.env.BASE_URL}images/house1/6.jpg`,
      `${import.meta.env.BASE_URL}images/house1/7.jpg`,
      `${import.meta.env.BASE_URL}images/house1/8.jpg`,
      `${import.meta.env.BASE_URL}images/house1/9.jpg`,
      `${import.meta.env.BASE_URL}images/house1/10.jpg`,
      `${import.meta.env.BASE_URL}images/house1/11.jpg`,
      `${import.meta.env.BASE_URL}images/house1/12.jpg`,
      `${import.meta.env.BASE_URL}images/house1/13.jpg`,
    ],
    description:
      "Cozy 3-bedroom single-family home in O'Fallon with comfortable living space, a basement, and a convenient suburban location.",
    amenities: [
      "3 Bedrooms",
      "2 Bathrooms",
      "Basement",
      "Garage",
      "Central Air",
      "Laundry",
    ],
    landlord: "James David",
    email: "Jammy768@splendid.com",
    phone: "504-673-8976",
    deposit: 1800,
    applicationFee: 45,
    leaseTerm: "12 months",
  },
  {
    id: 2,
    title: "Single Family Home",
    city: "Wentzville, MO",
    address: "124 Intrepid Ave Wentzville, MO 65536",
    rent: 1600,
    type: "Townhome",
    bedrooms: 3,
    bathrooms: 2.5,
    sqft: 2100,
    images: [
      `${import.meta.env.BASE_URL}images/house2/1.jpg`,
      `${import.meta.env.BASE_URL}images/house2/2.jpg`,
      `${import.meta.env.BASE_URL}images/house2/3.jpg`,
      `${import.meta.env.BASE_URL}images/house2/4.jpg`,
      `${import.meta.env.BASE_URL}images/house2/5.jpg`,
      `${import.meta.env.BASE_URL}images/house2/6.jpg`,
      `${import.meta.env.BASE_URL}images/house2/7.jpg`,
      `${import.meta.env.BASE_URL}images/house2/8.jpg`,
      `${import.meta.env.BASE_URL}images/house2/9.jpg`,
      `${import.meta.env.BASE_URL}images/house2/10.jpg`,
    ],
    description:
      "Spacious 3-bedroom Wentzville home with 2.5 bathrooms, 2,100 sqft of living space, a garage, basement, and central air.",
    amenities: [
      "Central Air",
      "Central Heating",
      "Garage",
      "Basement",
      "Garbage Disposal",
      "Pet-Friendly",
    ],
    landlord: "Ritesh",
    email: "ritesh124@splendid.com",
    phone: "314-555-2145",
    deposit: 1900,
    applicationFee: 45,
    leaseTerm: "12 months",
  },
  {
    id: 3,
    title: "Single Family Home",
    city: "O'fallon, MO",
    address: "159 Joseph St Ofallon, MO 63366",
    rent: 2000,
    type: "Single Family Home",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 1950,
    images: [
      `${import.meta.env.BASE_URL}images/house3/1.jpg`,
      `${import.meta.env.BASE_URL}images/house3/2.jpg`,
      `${import.meta.env.BASE_URL}images/house3/3.jpg`,
      `${import.meta.env.BASE_URL}images/house3/4.jpg`,
      `${import.meta.env.BASE_URL}images/house3/5.jpg`,
      `${import.meta.env.BASE_URL}images/house3/6.jpg`,
      `${import.meta.env.BASE_URL}images/house3/7.jpg`,
    ],
    description:
      "Comfortable family home in O'Fallon with convenient access to local shopping, restaurants, schools, and everyday services.",
    amenities: [
      "Central Air",
      "Central Heating",
      "2-car Garage",
      "Laundry",
      "Dishwasher",
      "Patio",
    ],
    landlord: "Madonna",
    email: "maddy123@splendid.com",
    phone: "573-555-3281",
    deposit: 1700,
    applicationFee: 45,
    leaseTerm: "12 months",
  },
  {
    id: 4,
    title: "Single Family Home",
    city: "Wentzville, MO",
    address: "100 Dry Brook Rd Wentzville, MO 63356",
    rent: 1750,
    type: "Single Family Home",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2000,
    images: [
      `${import.meta.env.BASE_URL}images/house4/1.jpg`,
      `${import.meta.env.BASE_URL}images/house4/2.jpg`,
      `${import.meta.env.BASE_URL}images/house4/3.jpg`,
      `${import.meta.env.BASE_URL}images/house4/4.jpg`,
      `${import.meta.env.BASE_URL}images/house4/5.jpg`,
      `${import.meta.env.BASE_URL}images/house4/6.jpg`,
      `${import.meta.env.BASE_URL}images/house4/7.jpg`,
    ],
    description:
      "Comfortable single family home offering multiple floor plans with convenient access to shopping, dining, and major roads.",
    amenities: [
      "In-Unit Washer & Dryer",
      "Private Patio",
      "Basement",
      "Off-Street Parking",
      "Dishwasher",
      "Garbage Disposal",
    ],
    landlord: "Meghana",
    email: "maggie@splendid.com",
    phone: "636-555-4172",
    deposit: 2000,
    applicationFee: 50,
    leaseTerm: "12 months",
  },
  {
    id: 5,
    title: "Single Family Home",
    city: "Wentzville, MO",
    address: "1 Prairie Point Dr Wentzville, MO 63367",
    rent: 1900,
    type: "Single Family Home",
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2050,
    images: [
      `${import.meta.env.BASE_URL}images/house5/1.jpg`,
      `${import.meta.env.BASE_URL}images/house5/2.jpg`,
      `${import.meta.env.BASE_URL}images/house5/3.jpg`,
      `${import.meta.env.BASE_URL}images/house5/4.jpg`,
      `${import.meta.env.BASE_URL}images/house5/5.jpg`,
      `${import.meta.env.BASE_URL}images/house5/6.jpg`,
      `${import.meta.env.BASE_URL}images/house5/7.jpg`,
      `${import.meta.env.BASE_URL}images/house5/8.jpg`,
      `${import.meta.env.BASE_URL}images/house5/9.jpg`,
    ],
    description:
      "Spacious single home offering multiple floor plans with convenient amenities and easy access to shopping and major highways.",
    amenities: [
      "In-Unit Washer & Dryer",
      "Fitness Center",
      "Swimming Pool",
      "Clubhouse",
      "Pet-Friendly",
      "Patio/Balcony",
    ],
    landlord: "Sanvika Josh",
    email: "san88@splendid.com",
    phone: "314-555-5628",
    deposit: 1850,
    applicationFee: 45,
    leaseTerm: "12 months",
  },
  {
    id: 6,
    title: "Single Family Home",
    city: "O'fallon, MO",
    address: "204 N Main St.  O'fallon, MO 63366",
    rent: 1950,
    type: "Single Family Home",
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2100,
    images: [
      `${import.meta.env.BASE_URL}images/house6/1.jpg`,
      `${import.meta.env.BASE_URL}images/house6/2.jpg`,
      `${import.meta.env.BASE_URL}images/house6/3.jpg`,
      `${import.meta.env.BASE_URL}images/house6/4.jpg`,
      `${import.meta.env.BASE_URL}images/house6/5.jpg`,
      `${import.meta.env.BASE_URL}images/house6/6.jpg`,
      `${import.meta.env.BASE_URL}images/house6/7.jpg`,
      `${import.meta.env.BASE_URL}images/house6/8.jpg`,
    ],
    description:
      "Charming single family home in O'Fallon with comfortable 3-bedroom and 3 bathroom homes and a convenient Main Street location.",
    amenities: [
      "Parking",
      "Air Conditioning",
      "Kitchen Appliances",
      "Laundry",
      "Community Spaces",
      "Pet-Friendly",
    ],
    landlord: "Jessica Davis",
    email: "jessica@splendid.com",
    phone: "573-555-6384",
    deposit: 1750,
    applicationFee: 40,
    leaseTerm: "12 months",
  },
  {
    id: 7,
    title: "Single Family Home",
    city: "Saint Peters, MO",
    address: "100 Grenache Blanc Blvd Saint Peters, MO 63105",
    rent: 2000,
    type: "Single Family Home",
    bedrooms: 3,
    bathrooms: 3,
    sqft: 1870,
    images: [
      `${import.meta.env.BASE_URL}images/house7/1.jpg`,
      `${import.meta.env.BASE_URL}images/house7/2.jpg`,
      `${import.meta.env.BASE_URL}images/house7/3.jpg`,
      `${import.meta.env.BASE_URL}images/house7/4.jpg`,
      `${import.meta.env.BASE_URL}images/house7/5.jpg`,
      `${import.meta.env.BASE_URL}images/house7/6.jpg`,
      `${import.meta.env.BASE_URL}images/house7/7.jpg`,
      `${import.meta.env.BASE_URL}images/house7/8.jpg`,
    ],
    description:
      "Comfortable housing community offering multiple floor plans with convenient access to shopping, dining, and major roads.",
    amenities: [
      "Swimming Pool",
      "Fitness Center",
      "Clubhouse",
      "In-Unit Laundry",
      "Pet-Friendly",
      "Parking",
    ],
    landlord: "Robert Anderson",
    email: "robert@splendid.com",
    phone: "636-555-7419",
    deposit: 2100,
    applicationFee: 50,
    leaseTerm: "12 months",
  },
  {
    id: 8,
    title: "Family Home",
    city: "Lake Saint Louis, MO",
    address: "4000 Brady Way Lake Saint Louis, MO 63367",
    rent: 1750,
    type: "Apartment",
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1910,
    images: [
      `${import.meta.env.BASE_URL}images/house8/1.jpg`,
      `${import.meta.env.BASE_URL}images/house8/2.jpg`,
      `${import.meta.env.BASE_URL}images/house8/3.jpg`,
      `${import.meta.env.BASE_URL}images/house8/4.jpg`,
      `${import.meta.env.BASE_URL}images/house8/5.jpg`,
      `${import.meta.env.BASE_URL}images/house8/6.jpg`,
      `${import.meta.env.BASE_URL}images/house8/7.jpg`,
    ],
    description:
      "Modern Lake Saint Louis apartment community offering comfortable floor plans, in-unit laundry, and convenient access to shopping and I-64.",
    amenities: [
      "In-Unit Washer & Dryer",
      "Fitness Center",
      "Swimming Pool",
      "Clubhouse",
      "Pet-Friendly",
      "Patio/Balcony",
    ],
    landlord: "Amyrah",
    email: "amyrah@splendid.com",
    phone: "314-555-8256",
    deposit: 1600,
    applicationFee: 45,
    leaseTerm: "12 months",
  },
  {
    id: 9,
    title: "Family Home",
    city: "Wentzville, MO",
    address: "124 Granite Way  Wentzville, MO 63367",
    rent: 2100,
    type: "Single Family Home",
    bedrooms: 3,
    bathrooms: 3,
    sqft: 1700,
    images: [
      `${import.meta.env.BASE_URL}images/house9/1.jpg`,
      `${import.meta.env.BASE_URL}images/house9/2.jpg`,
      `${import.meta.env.BASE_URL}images/house9/3.jpg`,
      `${import.meta.env.BASE_URL}images/house9/4.jpg`,
      `${import.meta.env.BASE_URL}images/house9/5.jpg`,
      `${import.meta.env.BASE_URL}images/house9/6.jpg`,
      `${import.meta.env.BASE_URL}images/house9/7.jpg`,
      `${import.meta.env.BASE_URL}images/house9/8.jpg`,
      `${import.meta.env.BASE_URL}images/house9/9.jpg`,
      `${import.meta.env.BASE_URL}images/house9/10.jpg`,
    ],
    description:
      "Comfortable Wentzville home with spacious bedrooms and a convenient location close to local shopping, dining, and major roads.",
    amenities: [
      "Central Air",
      "Central Heating",
      "Garage",
      "Laundry",
      "Dishwasher",
      "Patio",
    ],
    landlord: "Chaitanya",
    email: "chaitanya@splendid.com",
    phone: "573-555-9362",
    deposit: 1950,
    applicationFee: 45,
    leaseTerm: "12 months",
  },
  {
    id: 10,
    title: "Family Home",
    city: "Wentzville, MO",
    address: "2680 Droste Rd Wentzville, MO 63367",
    rent: 2000,
    type: "Townhome",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 1650,
    images: [
      `${import.meta.env.BASE_URL}images/house10/1.jpg`,
      `${import.meta.env.BASE_URL}images/house10/2.jpg`,
      `${import.meta.env.BASE_URL}images/house10/3.jpg`,
      `${import.meta.env.BASE_URL}images/house10/4.jpg`,
      `${import.meta.env.BASE_URL}images/house10/5.jpg`,
      `${import.meta.env.BASE_URL}images/house10/6.jpg`,
      `${import.meta.env.BASE_URL}images/house10/7.jpg`,
    ],
    description:
      "Modern 2-bedroom townhome with updated flooring, practical living space, private patio, and convenient off-street parking.",
    amenities: [
      "In-Unit Washer & Dryer",
      "Private Patio",
      "Basement",
      "Off-Street Parking",
      "Dishwasher",
      "Garbage Disposal",
    ],
    landlord: "Jennifer Moore",
    email: "jennifer@splendid.com",
    phone: "636-555-1473",
    deposit: 1800,
    applicationFee: 45,
    leaseTerm: "12 months",
  },
  {
    id: 11,
    title: "Family Home",
    city: "Lake Saint Louis, MO",
    address: "3237-3 Rue Royale St Lake saint louis, MO 63367",
    rent: 1350,
    type: "Apartment",
    bedrooms: 2,
    bathrooms: 2,
    sqft: 2100,
    images: [
      `${import.meta.env.BASE_URL}images/house11/1.jpg`,
      `${import.meta.env.BASE_URL}images/house11/2.jpg`,
      `${import.meta.env.BASE_URL}images/house11/3.jpg`,
      `${import.meta.env.BASE_URL}images/house11/4.jpg`,
      `${import.meta.env.BASE_URL}images/house11/5.jpg`,
      `${import.meta.env.BASE_URL}images/house11/6.jpg`,
      `${import.meta.env.BASE_URL}images/house11/7.jpg`,
    ],
    description:
      "Affordable and comfortable home in the Lake Saint Louis area with convenient access to local shopping, dining, and everyday amenities.",
    amenities: [
      "Air Conditioning",
      "Laundry",
      "Parking",
      "Dishwasher",
      "Kitchen Appliances",
      "Patio",
    ],
    landlord: "Daniel Joseph",
    email: "daniel@splendid.com",
    phone: "314-555-2584",
    deposit: 2000,
    applicationFee: 50,
    leaseTerm: "12 months",
  },
  {
    id: 12,
    title: "Family Home",
    city: "Lake Saint Louis, MO",
    address: "119 Carlton Point Dr Lake saint louis, MO 63367",
    rent: 1750,
    type: "Condo",
    bedrooms: 3,
    bathrooms: 3,
    sqft: 1900,
    images: [
      `${import.meta.env.BASE_URL}images/house12/1.jpg`,
      `${import.meta.env.BASE_URL}images/house12/2.jpg`,
      `${import.meta.env.BASE_URL}images/house12/3.jpg`,
      `${import.meta.env.BASE_URL}images/house12/4.jpg`,
      `${import.meta.env.BASE_URL}images/house12/5.jpg`,
      `${import.meta.env.BASE_URL}images/house12/6.jpg`,
    ],
    description:
      "Comfortable family home in Lake Saint Louis with spacious bedrooms, multiple bathrooms, and plenty of living space in a peaceful neighborhood.",
    amenities: [
      "Central Air",
      "Central Heating",
      "Garage",
      "Basement",
      "Laundry Hookups",
      "Patio",
    ],
    landlord: "Ashley Rithvik",
    email: "ashley@splendid.com",
    phone: "573-555-3695",
    deposit: 1750,
    applicationFee: 45,
    leaseTerm: "12 months",
  },
  {
    id: 13,
    title: "Family Home",
    city: "Lake Saint Louis, MO",
    address: "101 Lemon Dr Lake Saint Louis, MO 63367",
    rent: 1800,
    type: "Single Family Home",
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2000,
    images: [
      `${import.meta.env.BASE_URL}images/house13/1.jpg`,
      `${import.meta.env.BASE_URL}images/house13/2.jpg`,
      `${import.meta.env.BASE_URL}images/house13/3.jpg`,
      `${import.meta.env.BASE_URL}images/house13/4.jpg`,
      `${import.meta.env.BASE_URL}images/house13/5.jpg`,
      `${import.meta.env.BASE_URL}images/house13/6.jpg`,
      `${import.meta.env.BASE_URL}images/house13/7.jpg`,
    ],
    description:
      "Modern home in Lake St. Louis with quality finishes, granite countertops, stainless-steel appliances, and a full-size washer and dryer. Enjoy community amenities including a resort-style pool, fitness center, clubhouse, pickleball court, and outdoor courtyard with firepit and grills.",
    amenities: [
      "In-Unit Washer & Dryer",
      "Dishwasher",
      "Air Conditioning",
      "Patio/Balcony",
      "Fitness Center",
      "Swimming Pool",
    ],
    landlord: "Matthew Sen",
    email: "matthew@splendid.com",
    phone: "636-555-4728",
    deposit: 1900,
    applicationFee: 45,
    leaseTerm: "12 months",
  },
  {
    id: 14,
    title: "Family Home",
    city: "Lake Saint Louis, MO",
    address: "1000 Centennial Club Dr Lake Saint Louis, MO 63367",
    rent: 1350,
    type: "Townhome",
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1750,
    images: [
      `${import.meta.env.BASE_URL}images/house14/1.jpg`,
      `${import.meta.env.BASE_URL}images/house14/2.jpg`,
      `${import.meta.env.BASE_URL}images/house14/3.jpg`,
      `${import.meta.env.BASE_URL}images/house14/4.jpg`,
      `${import.meta.env.BASE_URL}images/house14/5.jpg`,
    ],
    description:
      "Brand-new 2-bedroom townhome in Lake Saint Louis with beautiful interior finishes, 2 bathrooms, and 1,750 sq ft of living space. Enjoy a pet-friendly community with a clubhouse, 24-hour fitness center, pool, and easy access to Hwy N and I-64.",
    amenities: [
      "In-Unit Washer & Dryer",
      "Attached Garage",
      "Clubhouse",
      "Fitness Center",
      "Resort-Style Pool",
      "Pet-Friendly",
    ],
    landlord: "Lucky Jade",
    email: "lauren@splendid.com",
    phone: "314-555-5831",
    deposit: 1850,
    applicationFee: 45,
    leaseTerm: "12 months",
  },
  {
    id: 15,
    title: "Family Home",
    city: "O'fallon, MO",
    address: "700 Fernwood Ter O'fallon, MO 63366",
    rent: 1750,
    type: "Single Family Home",
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2128,
    images: [
      `${import.meta.env.BASE_URL}images/house15/1.jpg`,
      `${import.meta.env.BASE_URL}images/house15/2.jpg`,
      `${import.meta.env.BASE_URL}images/house15/3.jpg`,
      `${import.meta.env.BASE_URL}images/house15/4.jpg`,
      `${import.meta.env.BASE_URL}images/house15/5.jpg`,
      `${import.meta.env.BASE_URL}images/house15/6.jpg`,
    ],
    description:
      "This 3-bedroom, 3-bathroom rental home in O'fallon, MO, could be just what you're looking for. Enjoy outdoor living on the private patio/balcony. W/D hookups are a convenient addition. See the pictures to learn more.",

    amenities: [
      "Central Air Conditioning",
      "2-car Garage",
      "Laundry Hookups",
      "Wood Fireplace",
      "Private Backyard",
      "Basement",
      "Garbage Disposal",
    ],
    landlord: "Karthik",
    email: "karthik@splendid.com",
    phone: "573-555-6942",
    deposit: 2100,
    applicationFee: 50,
    leaseTerm: "12 months",
  },
];

const RENT_FILTER = Object.freeze({
  ALL: "All",
  UNDER_1800: "Under $1,800",
  FROM_1800_To_2000: "$1,800-$2,000",
  OVER_2000: "Over $2,000",
});

export default function Properties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [rent, setRent] = useState(RENT_FILTER.ALL);
  const [homeType, setHomeType] = useState("All");
  const [bedrooms, setBedrooms] = useState("All");
  const [bathrooms, setBathrooms] = useState("All");
  const [location, setLocation] = useState("All");

  const clearFilters = () => {
    setRent("All");
    setHomeType("All");
    setBedrooms("All");
    setBathrooms("All");
    setLocation("All");
  };

  useEffect(() => {
    fetch("http://localhost:8080/properties")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load properties.");
        }
        return response.json();
      })
      .then(async (data) => {
        const propertiesWithImages = await Promise.all(
          data.map(async (property) => {
            const imageResponse = await fetch(
              `http://localhost:8080/property-images/property/${property.id}`,
            );

            if (!imageResponse.ok) {
              return { ...property, images: [] };
            }

            const images = await imageResponse.json();

            return {
              ...property,

              // Get the correct image path for old and newly uploaded images.
              images: images.map((image) => {
                // New images are stored in MySQL.
                if (image.imageName) {
                  return `http://localhost:8080/property-images/${image.id}/file`;
                }

                // Keep existing online image URLs working.
                if (image.imageUrl?.startsWith("http")) {
                  return image.imageUrl;
                }

                // Load older images from the frontend public folder.
                return `${import.meta.env.BASE_URL}${image.imageUrl?.replace(/^\/+/, "")}`;
              }),
            };
          }),
        );

        setProperties(propertiesWithImages);
      })
      .catch(() => {
        setError("Unable to load properties. Please try again later.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filteredProperties = properties.filter((property) => {
    let matchesRent = true;
    if (rent === RENT_FILTER.UNDER_1800) {
      matchesRent = property.rent < 1800;
    }

    if (rent === RENT_FILTER.FROM_1800_To_2000) {
      matchesRent = property.rent >= 1800 && property.rent <= 2000;
    }

    if (rent === RENT_FILTER.OVER_2000) {
      matchesRent = property.rent > 2000;
    }

    // Check whether the selected location matches the property's city.
    let matchesLocation = true;

    // If the user selected a specific city, compare the city names.
    if (location !== "All") {
      // Convert both city names to lowercase to avoid case differences.
      const propertyCity = property.city.toLowerCase();
      const selectedCity = location.toLowerCase();

      // Check whether both city names match.
      matchesLocation =
        propertyCity.replace(", mo", "").trim() ===
        selectedCity.replace(", mo", "").trim();
    }
    const matchesHomeType =
      homeType === "All" || property.propertyType === homeType;
    const matchesBedrooms =
      bedrooms === "All" || property.bedrooms === Number(bedrooms);
    const matchesBathrooms =
      bathrooms === "All" || property.bathrooms === Number(bathrooms);

    return (
      matchesRent &&
      matchesLocation &&
      matchesHomeType &&
      matchesBedrooms &&
      matchesBathrooms
    );
  });

  return (
    <main className="properties-page">
      <section className="properties-header">
        <h1>Find your perfect rental home</h1>

        <p> Find comfortable homes in peaceful Missouri neighborhoods. </p>
      </section>

      {/* Search and filters */}
      <div className="filters">
        <select
          value={location}
          onChange={(event) => setLocation(event.target.value)}
        >
          <option value="All">All Locations</option>
          <option value="Lake Saint Louis, MO">Lake Saint Louis, MO</option>
          <option value="Wentzville, MO">Wentzville, MO</option>
          <option value="O'Fallon, MO">O'Fallon, MO</option>
          <option value="Saint Peters, MO">Saint Peters, MO</option>
        </select>

        <select value={rent} onChange={(event) => setRent(event.target.value)}>
          <option value={RENT_FILTER.ALL}>Filter by Rent</option>
          <option value={RENT_FILTER.UNDER_1800}>Under $1,800</option>
          <option value={RENT_FILTER.FROM_1800_To_2000}>$1,800-$2,000</option>
          <option value={RENT_FILTER.OVER_2000}>Over $2,000</option>
        </select>

        <select
          value={homeType}
          onChange={(event) => setHomeType(event.target.value)}
        >
          <option value="All">Home Type</option>
          <option value="Single-family home">Single Family Home</option>
          <option value="Apartment">Apartment</option>
          <option value="Townhome">Townhome</option>
          <option value="Condo">Condo</option>
        </select>

        <select
          value={bedrooms}
          onChange={(event) => setBedrooms(event.target.value)}
        >
          <option value="All">Filter by Bed</option>
          <option value="2">2 Bedrooms</option>
          <option value="3">3 Bedrooms</option>
          <option value="4"> 4 Bedrooms</option>
        </select>

        <select
          value={bathrooms}
          onChange={(event) => setBathrooms(event.target.value)}
        >
          <option value="All">Filter by bath</option>
          <option value="1.5">1.5 bath</option>
          <option value="2"> 2 bath</option>
          <option value="2.5">2.5 bath</option>
          <option value="3">3 bath</option>
        </select>

        <button type="button" onClick={clearFilters}>
          {" "}
          Clear Filters
        </button>
      </div>

      {/* Number of listings */}
      {loading ? (
        <p>Loading properties...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <>
          <h2>
            {filteredProperties.length} out of {properties.length} listings
          </h2>

          <div className="property-grid">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          {filteredProperties.length === 0 && (
            <div className="no-results">
              <h2>No results found</h2>
              <p>Change searching.</p>
            </div>
          )}
        </>
      )}
    </main>
  );
}

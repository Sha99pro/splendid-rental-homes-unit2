import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import "./ApplicationForm.css";

export default function ApplicationForm() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8080/properties/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setProperty(data);
      })
      .catch((error) => {
        console.error("Error loading property:", error);
      });
  }, [id]);

  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");

    // Get the logged-in user's details from sessionStorage.
    const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));

    // Check whether a tenant is logged in.
    if (!loggedInUser || loggedInUser.role !== "TENANT") {
      setErrorMessage("Please log in with your tenant account.");
      return;
    }

    const formData = new FormData(event.target);

    const applicationData = {
      propertyId: Number(id),
      applicantId: loggedInUser.id,
      leaseStartDate: formData.get("leaseStartDate"),
      leaseLength: Number(formData.get("leaseLength")),
      monthlyIncome: Number(formData.get("monthlyIncome")),
      currentEmployer: formData.get("currentEmployer"),
      currentAddress: formData.get("currentAddress"),
      applicationDetails: JSON.stringify({
        propertyDetails: {
          property: formData.get("property"),
          monthlyRent: formData.get("monthlyRent"),
        },

        personalDetails: {
          firstName: formData.get("firstName"),
          lastName: formData.get("lastName"),
          dateOfBirth: formData.get("dateOfBirth"),
          phone: formData.get("phone"),
          email: formData.get("email"),
          employerPhone: formData.get("employerPhone"),
        },

        occupants: [
          {
            name: formData.get("occupant1Name"),
            birthDate: formData.get("occupant1BirthDate"),
            relationship: formData.get("occupant1Relationship"),
          },
          {
            name: formData.get("occupant2Name"),
            birthDate: formData.get("occupant2BirthDate"),
            relationship: formData.get("occupant2Relationship"),
          },
          {
            name: formData.get("occupant3Name"),
            birthDate: formData.get("occupant3BirthDate"),
            relationship: formData.get("occupant3Relationship"),
          },
          {
            name: formData.get("occupant4Name"),
            birthDate: formData.get("occupant4BirthDate"),
            relationship: formData.get("occupant4Relationship"),
          },
        ],

        rentalHistory: {
          current: {
            address: formData.get("currentAddress"),
            cityStateZip: formData.get("currentCityStateZip"),
            duration: formData.get("currentAddressDuration"),
            managerName: formData.get("currentManagerName"),
            managerPhone: formData.get("currentManagerPhone"),
          },

          previous1: {
            address: formData.get("previousAddress1"),
            cityStateZip: formData.get("previousCityStateZip1"),
            duration: formData.get("previousAddressDuration1"),
            managerName: formData.get("previousManagerName1"),
            managerPhone: formData.get("previousManagerPhone1"),
          },

          previous2: {
            address: formData.get("previousAddress2"),
            cityStateZip: formData.get("previousCityStateZip2"),
            duration: formData.get("previousAddressDuration2"),
            managerName: formData.get("previousManagerName2"),
            managerPhone: formData.get("previousManagerPhone2"),
          },
        },

        employmentHistory: {
          current: {
            employer: formData.get("currentEmploymentEmployer"),
            position: formData.get("currentPosition"),
            employmentFrom: formData.get("currentEmploymentFrom"),
            employmentTo: formData.get("currentEmploymentTo"),
            supervisor: formData.get("currentSupervisor"),
            supervisorPhone: formData.get("currentSupervisorPhone"),
            employerAddress: formData.get("currentEmployerAddress"),
          },

          previous1: {
            employer: formData.get("previousEmployer1"),
            position: formData.get("previousPosition1"),
            employmentFrom: formData.get("previousEmploymentFrom1"),
            employmentTo: formData.get("previousEmploymentTo1"),
            monthlyIncome: formData.get("previousMonthlyIncome1"),
            supervisor: formData.get("previousSupervisor1"),
            supervisorPhone: formData.get("previousSupervisorPhone1"),
            employerAddress: formData.get("previousEmployerAddress1"),
          },

          previous2: {
            employer: formData.get("previousEmployer2"),
            position: formData.get("previousPosition2"),
            employmentFrom: formData.get("previousEmploymentFrom2"),
            employmentTo: formData.get("previousEmploymentTo2"),
            monthlyIncome: formData.get("previousMonthlyIncome2"),
            supervisor: formData.get("previousSupervisor2"),
            supervisorPhone: formData.get("previousSupervisorPhone2"),
            employerAddress: formData.get("previousEmployerAddress2"),
          },
        },

        otherIncomeSources: [
          {
            type: formData.get("otherIncomeType1"),
            monthlyIncome: formData.get("otherMonthlyIncome1"),
            provider: formData.get("otherIncomeProvider1"),
            address: formData.get("otherIncomeAddress1"),
            phone: formData.get("otherIncomePhone1"),
          },
          {
            type: formData.get("otherIncomeType2"),
            monthlyIncome: formData.get("otherMonthlyIncome2"),
            provider: formData.get("otherIncomeProvider2"),
            address: formData.get("otherIncomeAddress2"),
            phone: formData.get("otherIncomePhone2"),
          },
        ],

        emergencyContact: {
          name: formData.get("emergencyContactName"),
          phone: formData.get("emergencyContactPhone"),
          relationship: formData.get("emergencyContactRelationship"),
          address: formData.get("emergencyContactAddress"),
        },

        vehicles: [
          {
            makeModel: formData.get("vehicle1MakeModel"),
            year: formData.get("vehicle1Year"),
            color: formData.get("vehicle1Color"),
            plate: formData.get("vehicle1Plate"),
            state: formData.get("vehicle1State"),
          },
          {
            makeModel: formData.get("vehicle2MakeModel"),
            year: formData.get("vehicle2Year"),
            color: formData.get("vehicle2Color"),
            plate: formData.get("vehicle2Plate"),
            state: formData.get("vehicle2State"),
          },
          {
            makeModel: formData.get("vehicle3MakeModel"),
            year: formData.get("vehicle3Year"),
            color: formData.get("vehicle3Color"),
            plate: formData.get("vehicle3Plate"),
            state: formData.get("vehicle3State"),
          },
        ],

        otherInformation: {
          evicted: formData.get("evicted"),
          evictionDetails: formData.get("evictionDetails"),

          convicted: formData.get("convicted"),
          convictionDetails: formData.get("convictionDetails"),

          bankruptcy: formData.get("bankruptcy"),
          bankruptcyDetails: formData.get("bankruptcyDetails"),

          smoke: formData.get("smoke"),
          pets: formData.get("pets"),
          petDetails: formData.get("petDetails"),

          howDidYouHearAboutUs: formData.get("howDidYouHearAboutUs"),
        },

        agreement: {
          applicantSignature: formData.get("applicantSignature"),
          applicantSignatureDate: formData.get("applicantSignatureDate"),
        },

        coSigner: {
          fullName: formData.get("coSignerFullName"),
          unitAppliedFor: formData.get("coSignerUnitAppliedFor"),
          signature: formData.get("coSignerSignature"),
          signatureDate: formData.get("coSignerSignatureDate"),
        },
      }),

      message: "I am interested in renting this property.",
    };

    console.log("Application data being sent:", applicationData);

    try {
      const response = await fetch(
        "http://localhost:8080/rental-applications",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(applicationData),
        },
      );

      if (!response.ok) {
        if (response.status === 409) {
          setErrorMessage(
            "You already have an active application for this property. You can apply again if your previous application is rejected.",
          );
          return;
        }
        throw new Error("Failed to submit application");
      }

      setSubmitted(true);
    } catch (error) {
      console.error("Application submission error:", error);

      setErrorMessage("Something went wrong. Please try again.");
    }
  }
  {
    /*conditional rendering: based on application submission status */
  }
  if (submitted) {
    return (
      <div className="application-submitted">
        <h1>Application Submitted</h1>
        <p>Your application has been submitted successfully. </p>
        <p>The landlord will review your application. </p>
        <p>You can view your application status from your dashboard.</p>
        <p className="application-status">
          Application status: <strong>Pending</strong>
        </p>

        <div className="application-buttons">
          <Link to="/tenant-dashboard">
            <button>View Application Status</button>
          </Link>
          <Link to="/properties">
            <button>Browse more homes</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="application-form">
      {!submitted && (
        <form onSubmit={handleSubmit}>
          <h1>Splendid Rental Homes</h1>
          <h2>Rental Application Form</h2>

          {/*Property & Lease*/}
          <section>
            <h2>1.Property &Lease:</h2>
            <label>Property</label>
            <input
              type="text"
              name="property"
              value={property ? property.address : ""}
              readOnly
            />

            <label>Monthly Rent</label>
            <input
              type="text"
              name="monthlyRent"
              value={property ? property.rent : ""}
              readOnly
            />

            <label>Lease length</label>
            <input type="text" name="leaseLength" required />

            <label>Start Date</label>
            <input type="date" name="leaseStartDate" required />
          </section>

          {/* Personal Details*/}
          <section>
            <h2>Personal Details</h2>

            <label>First Name</label>
            <input type="text" name="firstName" required />
            <label>Last Name</label>
            <input type="text" name="lastName" required />

            <label>Date of Birth</label>
            <input type="date" name="dateOfBirth" />

            <label>SSN</label>
            <input
              type="text"
              pattern="[0-9]{3}-[0-9]{2}-[0-9]{4}"
              placeholder="123-45-6789"
            />

            <label>Driver's License# / State ID</label>
            <input type="text" required />

            <label>Phone #</label>
            <input
              type="tel"
              pattern="[0-9]{10}"
              placeholder="1234567890"
              name="phone"
              required
            />

            <label>Email</label>
            <input type="email" name="email" required />

            <label>Current Employer</label>
            <input type="text" name="currentEmployer" />

            <label>Employer Phone #</label>
            <input
              type="tel"
              name="employerPhone"
              pattern="[0-9]{10}"
              placeholder="1234567890"
            />
          </section>

          {/*Roommates/other Occupants*/}

          <section>
            <h2>Roommates/ Other Occupants </h2>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Full Name- First, Middle, Last</th>
                    <th>Birth date(MM/DD/YYYY)</th>
                    <th>Relationship to you</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>
                      <input type="text" name="occupant1Name" />
                    </td>
                    <td>
                      <input type="date" name="occupant1BirthDate" />
                    </td>
                    <td>
                      <input type="text" name="occupant1Relationship" />
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <input type="text" name="occupant2Name" />
                    </td>
                    <td>
                      <input type="date" name="occupant2BirthDate" />
                    </td>
                    <td>
                      <input type="text" name="occupant2Relationship" />
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <input type="text" name="occupant3Name" />
                    </td>
                    <td>
                      <input type="date" name="occupant3BirthDate" />
                    </td>
                    <td>
                      <input type="text" name="occupant3Relationship" />
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <input type="text" name="occupant4Name" />
                    </td>
                    <td>
                      <input type="date" name="occupant4BirthDate" />
                    </td>
                    <td>
                      <input type="text" name="occupant4Relationship" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/*Rental History */}
          <section>
            <h2>
              Rental History(Please list your most recent addresses or from past
              five years.)
            </h2>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th></th>
                    <th>Current Address</th>
                    <th>Previous Address</th>
                    <th>Previous address</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <th>Street Address</th>
                    <td>
                      <input type="text" name="currentAddress" required />
                    </td>
                    <td>
                      <input type="text" name="previousAddress1" />
                    </td>
                    <td>
                      <input type="text" name="previousAddress2" />
                    </td>
                  </tr>

                  <tr>
                    <th>City, State, Zip</th>
                    <td>
                      <input type="text" name="currentCityStateZip" />
                    </td>
                    <td>
                      <input type="text" name="previousCityStateZip1" />
                    </td>
                    <td>
                      <input type="text" name="previousCityStateZip2" />
                    </td>
                  </tr>

                  <tr>
                    <th>How long at this address</th>
                    <td>
                      <input type="text" name="currentAddressDuration" />
                    </td>
                    <td>
                      <input type="text" name="previousAddressDuration1" />
                    </td>
                    <td>
                      <input type="text" name="previousAddressDuration2" />
                    </td>
                  </tr>

                  <tr>
                    <th>Manager/Owner Name</th>
                    <td>
                      <input type="text" name="currentManagerName" />
                    </td>
                    <td>
                      <input type="text" name="previousManagerName1" />
                    </td>
                    <td>
                      <input type="text" name="previousManagerName2" />
                    </td>
                  </tr>

                  <tr>
                    <th>Manager/Owner Phone</th>
                    <td>
                      <input
                        type="tel"
                        pattern="[0-9]{10}"
                        placeholder="1234567890"
                        name="currentManagerPhone"
                      />
                    </td>
                    <td>
                      <input
                        type="tel"
                        pattern="[0-9]{10}"
                        placeholder="1234567890"
                        name="previousManagerPhone1"
                      />
                    </td>
                    <td>
                      <input
                        type="tel"
                        pattern="[0-9]{10}"
                        placeholder="1234567890"
                        name="previousManagerPhone2"
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Employment History*/}
          <section>
            <h2>
              {" "}
              Income-Employment History(Please list employment from past five
              years & other sources of income.)
            </h2>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th></th>
                    <th>Current Employer</th>
                    <th>Previous Employer</th>
                    <th> Previous Employer</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <th>Employed by</th>
                    <td>
                      <input
                        type="text"
                        name="currentEmploymentEmployer"
                        required
                      />
                    </td>
                    <td>
                      <input type="text" name="previousEmployer1" />
                    </td>
                    <td>
                      <input type="text" name="previousEmployer2" />
                    </td>
                  </tr>
                  <tr>
                    <th>Position</th>
                    <td>
                      <input type="text" name="currentPosition" />
                    </td>
                    <td>
                      <input type="text" name="previousPosition1" />
                    </td>
                    <td>
                      <input type="text" name="previousPosition2" />
                    </td>
                  </tr>
                  <tr>
                    <th>Dates of Employment(From...To)</th>
                    <td>
                      <div>
                        <label>From:</label>
                        <input type="date" name="currentEmploymentFrom" />
                      </div>

                      <div>
                        <label>To:</label>
                        <input type="date" name="currentEmploymentTo" />
                      </div>
                    </td>
                    <td>
                      <div>
                        <label>From:</label>
                        <input type="date" name="previousEmploymentFrom1" />
                      </div>

                      <div>
                        <label>To:</label>
                        <input type="date" name="previousEmploymentTo1" />
                      </div>
                    </td>
                    <td>
                      <div>
                        <label>From:</label>
                        <input type="date" name="previousEmploymentFrom2" />
                      </div>

                      <div>
                        <label>To:</label>
                        <input type="date" name="previousEmploymentTo2" />
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <th>Monthly Income</th>
                    <td>
                      <input type="text" name="monthlyIncome" required />
                    </td>
                    <td>
                      <input type="text" name="previousMonthlyIncome1" />
                    </td>
                    <td>
                      <input type="text" name="previousMonthlyIncome2" />
                    </td>
                  </tr>

                  <tr>
                    <th>Name of Supervisor</th>
                    <td>
                      <input type="text" name="currentSupervisor" />
                    </td>
                    <td>
                      <input type="text" name="previousSupervisor1" />
                    </td>
                    <td>
                      <input type="text" name="previousSupervisor2" />
                    </td>
                  </tr>

                  <tr>
                    <th>Supervisor's Phone#</th>
                    <td>
                      <input
                        type="tel"
                        pattern="[0-9]{10}"
                        placeholder="1234567890"
                        name="currentSupervisorPhone"
                      />
                    </td>
                    <td>
                      <input
                        type="tel"
                        pattern="[0-9]{10}"
                        placeholder="1234567890"
                        name="previousSupervisorPhone1"
                      />
                    </td>
                    <td>
                      <input
                        type="tel"
                        pattern="[0-9]{10}"
                        placeholder="1234567890"
                        name="previousSupervisorPhone2"
                      />
                    </td>
                  </tr>

                  <tr>
                    <th>Address-Street, City, State, Zip</th>
                    <td>
                      <input type="text" name="currentEmployerAddress" />
                    </td>
                    <td>
                      <input type="text" name="previousEmployerAddress1" />
                    </td>
                    <td>
                      <input type="text" name="previousEmployerAddress2" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/*Other Income sources*/}
          <section>
            <h2>Other income Sources</h2>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Monthly Income</th>
                    <th>Name of Provider</th>
                    <th>Address-Street, City, State, Zip</th>
                    <th>Phone #</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>
                      <input type="text" name="otherIncomeType1" />
                    </td>
                    <td>
                      <input type="text" name="otherMonthlyIncome1" />
                    </td>
                    <td>
                      <input type="text" name="otherIncomeProvider1" />
                    </td>
                    <td>
                      <input type="text" name="otherIncomeAddress1" />
                    </td>
                    <td>
                      <input type="tel" name="otherIncomePhone1" />
                    </td>
                  </tr>

                  <tr>
                    <td>
                      <input type="text" name="otherIncomeType2" />
                    </td>
                    <td>
                      <input type="text" name="otherMonthlyIncome2" />
                    </td>
                    <td>
                      <input type="text" name="otherIncomeProvider2" />
                    </td>
                    <td>
                      <input type="text" name="otherIncomeAddress2" />
                    </td>
                    <td>
                      <input type="tel" name="otherIncomePhone2" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/*Emergency Contact Info */}
          <section>
            <h2>Emergency Contact Information</h2>
            <label>Name</label>
            <input type="text" name="emergencyContactName" />

            <label>Phone # </label>
            <input
              type="tel"
              pattern="[0-9]{10}"
              placeholder="1234567890"
              name="emergencyContactPhone"
            />

            <label>Relationship</label>
            <input type="text" name="emergencyContactRelationship" />

            <label>Address-Street, City, State, Zip</label>
            <input type="text" name="emergencyContactAddress" />
          </section>

          {/*Vehicles*/}
          <section>
            <h2>Vehicles</h2>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Make &Model</th>
                    <th>Year</th>
                    <th>Color</th>
                    <th>Plate #</th>
                    <th>State</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <input type="text" name="vehicle1MakeModel" />
                    </td>
                    <td>
                      <input type="text" name="vehicle1Year" />
                    </td>
                    <td>
                      <input type="text" name="vehicle1Color" />
                    </td>
                    <td>
                      <input type="text" name="vehicle1Plate" />
                    </td>
                    <td>
                      <input type="text" name="vehicle1State" />
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <input type="text" name="vehicle2MakeModel" />
                    </td>
                    <td>
                      <input type="text" name="vehicle2Year" />
                    </td>
                    <td>
                      <input type="text" name="vehicle2Color" />
                    </td>
                    <td>
                      <input type="text" name="vehicle2Plate" />
                    </td>
                    <td>
                      <input type="text" name="vehicle2State" />
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <input type="text" name="vehicle3MakeModel" />
                    </td>
                    <td>
                      <input type="text" name="vehicle3Year" />
                    </td>
                    <td>
                      <input type="text" name="vehicle3Color" />
                    </td>
                    <td>
                      <input type="text" name="vehicle3Plate" />
                    </td>
                    <td>
                      <input type="text" name="vehicle3State" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Other Info */}
          <section>
            <h2>Other Information</h2>

            <p>Have you ever been evicted?</p>
            <label>
              <input type="radio" name="evicted" value="Yes" />
              Yes
            </label>
            <label>
              <input type="radio" name="evicted" value="No" />
              No
            </label>

            <p>If Yes, When & Why</p>
            <textarea
              name="evictionDetails"
              maxLength="250"
              placeholder="Enter here"
            />

            <p>Have you ever been convicted of a felony?</p>
            <label>
              <input type="radio" name="convicted" value="Yes" />
              Yes
            </label>
            <label>
              <input type="radio" name="convicted" value="No" />
              No
            </label>

            <p>If Yes, When & Why</p>
            <textarea
              name="convictionDetails"
              maxLength="250"
              placeholder="Enter here"
            />

            <p> Have you ever filed for bankruptcy</p>
            <label>
              <input type="radio" name="bankruptcy" value="Yes" />
              Yes
            </label>
            <label>
              <input type="radio" name="bankruptcy" value="No" />
              No
            </label>

            <p>If Yes, When & Why</p>
            <textarea
              name="bankruptcyDetails"
              maxLength="250"
              placeholder="Enter here"
            />

            <p>Do you currently smoke?</p>
            <label>
              <input type="radio" name="smoke" value="Yes" />
              Yes
            </label>
            <label>
              <input type="radio" name="smoke" value="No" />
              No
            </label>

            <p>Do you have any pets?</p>
            <label>
              <input type="radio" name="pets" value="Yes" />
              Yes
            </label>
            <label>
              <input type="radio" name="pets" value="No" />
              No
            </label>

            <p>If yes, please list each Type, Breed & Approx. Weight</p>
            <textarea
              name="petDetails"
              maxLength="200"
              placeholder="Enter Type, Breed, Weight here"
            />

            <p>How did you learn about us?</p>
            <textarea name="howDidYouHearAboutUs" maxLength="100" />
          </section>

          {/* Agreement & consent to background check */}
          <section>
            <h2>Agreement & Consent to Background Check</h2>
            <p>
              I believe that the statements I have made are true and correct. I
              hereby authorize the verification of information I provided,
              communication with any and all names listed on this application
              and for the issuer of this form to conduct a background check to
              obtain additional information on credit history, criminal history
              and all Unlawful Detainers. I understand that any discrepancy or
              lack of information may result in the rejection of this
              application. I understand that this is an application for a home
              or apartment and doesnot constitute a rental or lease agreement in
              whole or in part. I further understand that there is a
              non-refundable fee to cover the cost of processing my application
              and I am not entitled to a refund.{" "}
            </p>
            <div className="signature-section">
              <div>
                <label>Signature:</label>{" "}
                <input type="text" name="applicantSignature" />
              </div>
              <div>
                <label>Date:</label>{" "}
                <input type="date" name="applicantSignatureDate" />
              </div>
            </div>
          </section>

          {/*Co-signer */}
          <section>
            <h2>Co-Signer</h2>
            <p>
              By signing this form, Co-signer authorizes the landlord to perform
              a credit check or background check, if necessary. Co-signer forms
              are accepted at the landlord's discretion, and a co-signer form
              does not in any way guarantee an applicant a rental unit. Failure
              ro fully compete a requested co-signer form may result in the
              landlord refusing a rental application.
            </p>
          </section>

          {/*Co-signing for*/}
          <section>
            <h2>Co-signing for</h2>
            <label>Full Name</label>
            <input type="text" name="coSignerFullName" />
            <label>Unit Applied for</label>
            <input type="text" name="coSignerUnitAppliedFor" />
          </section>

          <section>
            <p>
              It is hereby agreed that the aforementioned Co-signer will assume
              any and all responsibilities and/or obligations of the
              Leaseholder's share of expenses if the Leaseholder cannot or will
              not oblige. This Co-signer agreement will remain in force
              throughout the entire term of the Leasholder's tenancy, even if
              the tenancy is extended and/or changed in its terms.
            </p>
            <label>Signature:</label>
            <input type="text" name="coSignerSignature" />
            <label>Date:</label>
            <input type="date" name="coSignerSignatureDate" />
          </section>

          {/*List of proofs*/}

          <p>
            List of Required documents to be submitted for Application
            processing. Copy of each, valid Driver's License OR valid Government
            Identification card, Recent 3 pay stubs or Proof of Income sources
            for past 3 months, Latest Eployment offer letter confirming
            employment. It is require to have tenant's insurance after lease
            signed. Send signed application form and reuired documents to
            email-id:Splendid@gmail.com .
          </p>
          <h3>Applicant 1</h3>
          <label>Driver's License</label>
          <input type="file" />
          <label>Government ID</label>
          <input type="file" />
          <label>Recent 3 pay stubs</label>
          <input type="file" />
          <label>Latest employment offer letter</label>
          <input type="file" />

          <section>
            {errorMessage && (
              <p className="application-error">{errorMessage}</p>
            )}

            <button type="submit">Submit Application</button>
          </section>
        </form>
      )}
    </main>
  );
}

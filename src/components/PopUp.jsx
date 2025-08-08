import React, { useState } from "react";
import { useRouter } from "next/router";
import PhoneInput from "react-phone-input-2";

const PopUp = ({ onClose }) => {
  const router = useRouter();
  const [showSlider, setShowSlider] = useState(false);
  const [step, setStep] = useState(1);
  const [selectedOption, setSelectedOption] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Consolidated form data state
  const [formData, setFormData] = useState({
    businessActivity: "",
    setupReason: "",
    timeline: "",
    targetCountry: "",
    firstName: "",
    lastName: "",
    phoneNumber: "",
    country: "",
    email: "",
  });

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    setError("");

    // Update formData based on current step
    const fieldMap = {
      1: "businessActivity",
      2: "setupReason",
      3: "timeline",
      4: "targetCountry",
    };

    if (fieldMap[step]) {
      setFormData((prev) => ({ ...prev, [fieldMap[step]]: option }));
    }
  };

  const nextStep = () => {
    if (!selectedOption) {
      setError("Please enter the required information before proceeding.");
      return;
    }
    setStep(step + 1);
    setSelectedOption("");
    setError("");
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
    setSelectedOption("");
    setError("");
  };

  const handleSubmit = async () => {
    // Validate all required fields
    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.phoneNumber ||
      !formData.country ||
      !formData.email
    ) {
      setError("Please fill out all the fields.");
      return;
    }

    if (emailError) {
      setError("Please fix the email error before submitting.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      // Make POST request to your API endpoint
      const response = await fetch(
        "https://rbkbusinessworld.com/api/send-popup-email.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      // Handle successful submission
      setSubmitted(true);
      setStep(6);
    } catch (error) {
      console.error("Error submitting form:", error);
      setError("There was an error submitting your form. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Input change handlers
  const handleFirstNameChange = (e) => {
    setFormData((prev) => ({ ...prev, firstName: e.target.value }));
  };

  const handleLastNameChange = (e) => {
    setFormData((prev) => ({ ...prev, lastName: e.target.value }));
  };

  const handlePhoneNumberChange = (value) => {
    setFormData((prev) => ({ ...prev, phoneNumber: value }));
  };
  const handleCountryChange = (e) => {
    setFormData((prev) => ({ ...prev, country: e.target.value }));
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, email: value }));

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      setEmailError("Please enter a valid email address.");
    } else {
      setEmailError("");
    }
  };

  const handleRedirectToHome = () => {
    router.push("/");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 sm:p-10 mt-14">
      {/* Popup Container */}
      <div className="relative w-full  sm:h-auto sm:w-[90%] md:w-[80%] lg:w-[70%] xl:w-[60%] max-w-5xl bg-white rounded-lg shadow-xl overflow-y-auto">
        {/* Fixed Logo in Top Left Corner */}
        <div className="absolute z-50 top-4 left-4 sm:top-6 sm:left-8">
          <img
            src="/BUSINESS_WORLD_WHITE_CORRECTED.png"
            alt="Business World Logo"
            className="h-8 sm:h-10 md:h-12"
          />
        </div>

        <div
          className="bg-cover bg-center h-[550px]  md:h-[500px] lg:h-[580px] flex items-center text-white px-4 sm:px-6 md:px-16 -mt-16 sm:-mt-20"
          style={{ backgroundImage: "url('/abouts.jpg')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-l from-[#26B351] to-[#1982C5] opacity-80"></div>
          <button
            onClick={onClose}
            className="absolute p-1 text-white transition bg-black rounded-sm top-2 right-2 sm:top-4 sm:right-4 hover:bg-gray-600"
          >
            ✖
          </button>
          {!showSlider ? (
            <div className="relative z-10 w-full pt-16 text-center transition-all duration-500 sm:mt-20 md:text-left">
              <h1 className="text-2xl font-bold sm:text-3xl font-rajdhani md:text-4xl lg:text-5xl">
                Get a Setup Plan for Your Business!
              </h1>
              <p className="mt-3 text-sm text-gray-200 sm:mt-4 sm:text-lg md:text-xl font-inter">
                Starting a business in the UK, US, UAE, Hong Kong or Singapore?
                Get an estimate based on your business needs. Fill out a quick
                form and explore your best options!
              </p>

              <div className="mt-4 sm:mt-6">
                <button
                  onClick={() => setShowSlider(true)}
                  className="px-4 py-2 text-sm font-bold font-inter text-white transition bg-orange-500 rounded-lg shadow-lg sm:px-6 sm:py-3 sm:text-lg hover:bg-orange-600"
                >
                  Get estimate now
                </button>
              </div>
            </div>
          ) : (
            <div className="relative z-10 w-full mt-20 text-center transition-all duration-500 sm:mt-32 md:text-left">
              {step === 1 && (
                <div className="fade-in">
                  <h1 className="text-xl font-bold font-rajdhani sm:text-2xl md:text-3xl">
                    Choose your business activity to start your business setup
                    cost estimate.
                  </h1>
                  <p className="mt-2 text-base text-gray-300 sm:text-sm md:text-md">
                    Select your business activity to determine the ideal
                    location, license, and estimated setup cost.
                  </p>

                  <div className="relative mt-4 text-center sm:mt-6">
                    <div className="relative inline-block w-full">
                      <select
                        className="w-full p-3 text-sm text-black bg-white border border-gray-300 rounded-lg cursor-pointer sm:p-4 sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={selectedOption}
                        onChange={(e) => handleOptionSelect(e.target.value)}
                      >
                        <option value="" disabled>
                          Type or select an option
                        </option>
                        {[
                          "Consulting",
                          "Technology",
                          "Food & Beverage",
                          "Retail",
                          "Marketing",
                          "E-Commerce",
                          "Apparel",
                          "Construction",
                          "Finance",
                          "Electronics",
                          "Education",
                          "Engineering",
                          "Healthcare",
                          "Media",
                          "Shipping",
                          "Agriculture",
                          "Manufacturing",
                          "Recruitment",
                          "Chemicals",
                          "Machinery",
                          "Energy",
                          "Banking",
                          "Utilities",
                          "Private Equity",
                          "Venture Capital",
                          "Recreation",
                          "Environmental",
                          "Biotechnology",
                          "Other",
                        ].map((option) => (
                          <option
                            key={option}
                            value={option}
                            className="p-2 bg-transparent sm:p-4"
                          >
                            {option}
                          </option>
                        ))}
                      </select>

                      <div className="absolute inset-y-0 flex items-center pointer-events-none right-3 sm:right-4">
                        ▼
                      </div>
                    </div>
                  </div>

                  {selectedOption === "Other" && (
                    <div className="mt-4 sm:mt-6">
                      <textarea
                        className="w-full p-3 text-sm text-black bg-transparent border border-gray-300 rounded-lg sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
                        rows="3"
                        placeholder="Please specify your business activity..."
                        onChange={(e) => handleOptionSelect(e.target.value)}
                        value={selectedOption}
                      />
                    </div>
                  )}

                  <div className="flex justify-between mt-4 sm:mt-6">
                    <button
                      onClick={prevStep}
                      className="px-4 py-2 text-sm font-bold text-white bg-gray-500 rounded-lg shadow-lg sm:px-6 sm:py-3 sm:text-lg hover:bg-gray-600"
                    >
                      Back
                    </button>
                    <button
                      onClick={nextStep}
                      className="px-4 py-2 text-sm font-bold text-white bg-orange-500 rounded-lg shadow-lg sm:px-6 sm:py-3 sm:text-lg hover:bg-orange-600"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="fade-in">
                  <h1 className="mt-10 text-lg font-bold font-rajdhani sm:text-2xl md:text-3xl lg:text-4xl">
                    What is your main reason for setting up a company?
                  </h1>
                  {/* <p className="mt-1 text-xs text-gray-300 sm:mt-2 sm:text-sm md:text-md">
                  This will help us determine the potential type of company
                  structure you will need for your company.
                </p> */}

                  <div className="grid grid-cols-1 gap-2 mt-3 text-center sm:grid-cols-2 sm:gap-4">
                    {[
                      "New company formation",
                      "Expansion plan (ie. new branch or franchise)",
                      "Company relocation",
                      "Visa purposes only",
                    ].map((option) => (
                      <button
                        key={option}
                        onClick={() => handleOptionSelect(option)}
                        className={`px-3 py-2 sm:px-6 sm:py-3 text-xs sm:text-sm md:text-base transition border border-white rounded-lg ${
                          selectedOption === option
                            ? "bg-white text-black font-bold"
                            : "hover:bg-white hover:text-black"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                  {error && (
                    <p className="mt-1 text-xs text-red-500 sm:mt-2 sm:text-sm">
                      {error}
                    </p>
                  )}

                  <div className="flex justify-between mt-3 sm:mt-4">
                    <button
                      onClick={prevStep}
                      className="px-4 py-2 text-sm font-bold text-white bg-gray-500 rounded-lg shadow-lg sm:px-6 sm:py-3 sm:text-lg hover:bg-gray-600"
                    >
                      Back
                    </button>
                    <button
                      onClick={nextStep}
                      className="px-4 py-2 text-sm font-bold text-white bg-orange-500 rounded-lg shadow-lg sm:px-6 sm:py-3 sm:text-lg hover:bg-orange-600"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="fade-in">
                  <h1 className="text-xl font-bold font-rajdhani sm:text-2xl md:text-3xl lg:text-4xl">
                    When do you plan to start your business?
                  </h1>

                  <div className="grid grid-cols-2 gap-2 mt-4 text-center sm:gap-4 sm:mt-6 md:mt-10">
                    {["This Month", "Next Month", "3 Months", "6 Months"].map(
                      (option) => (
                        <button
                          key={option}
                          onClick={() => handleOptionSelect(option)}
                          className={`px-3 py-2 sm:px-6 sm:py-3 text-xs sm:text-sm md:text-base transition border border-white rounded-lg ${
                            selectedOption === option
                              ? "bg-white text-black font-bold"
                              : "hover:bg-white hover:text-black"
                          }`}
                        >
                          {option}
                        </button>
                      )
                    )}
                  </div>

                  {error && (
                    <p className="mt-1 text-xs text-red-500 sm:mt-2 sm:text-sm">
                      {error}
                    </p>
                  )}

                  <div className="flex justify-between mt-4 sm:mt-6">
                    <button
                      onClick={prevStep}
                      className="px-4 py-2 text-sm font-bold text-white bg-gray-500 rounded-lg shadow-lg sm:px-6 sm:py-3 sm:text-lg hover:bg-gray-600"
                    >
                      Back
                    </button>
                    <button
                      onClick={nextStep}
                      className="px-4 py-2 text-sm font-bold text-white bg-orange-500 rounded-lg shadow-lg sm:px-6 sm:py-3 sm:text-lg hover:bg-orange-600"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="fade-in">
                  <h1 className="text-xl font-bold font-rajdhani sm:text-2xl md:text-3xl lg:text-4xl">
                    Which country do you want to setup your business in?
                  </h1>
                  <div className="grid grid-cols-1 gap-2 mt-3 text-center sm:grid-cols-2 sm:gap-4 sm:mt-5">
                    {[
                      "United Kingdom",
                      "United States America",
                      "United Arab Emirates",
                      "Singapore",
                      "Hong Kong",
                    ].map((option) => (
                      <button
                        key={option}
                        onClick={() => handleOptionSelect(option)}
                        className={`px-3 py-2 sm:px-6 sm:py-3 text-xs sm:text-sm md:text-base transition border border-white rounded-lg ${
                          selectedOption === option
                            ? "bg-white text-black font-bold"
                            : "hover:bg-white hover:text-black"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                  {error && (
                    <p className="mt-1 text-xs text-red-500 sm:mt-2 sm:text-sm">
                      {error}
                    </p>
                  )}

                  <div className="flex justify-between mt-4 sm:mt-6">
                    <button
                      onClick={prevStep}
                      className="px-4 py-2 text-sm font-bold text-white bg-gray-500 rounded-lg shadow-lg sm:px-6 sm:py-3 sm:text-lg hover:bg-gray-600"
                    >
                      Back
                    </button>
                    <button
                      onClick={nextStep}
                      className="px-4 py-2 text-sm font-bold text-white bg-orange-500 rounded-lg shadow-lg sm:px-6 sm:py-3 sm:text-lg hover:bg-orange-600"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="fade-in">
                  <h1 className="text-xl font-bold sm:text-2xl font-rajdhani md:text-3xl">
                    Your business setup estimate is ready!
                  </h1>

                  <div className="flex flex-col justify-between mt-3 space-y-3 text-center sm:flex-row sm:mt-4 sm:space-y-0 sm:space-x-4">
                    <input
                      type="text"
                      className="w-full p-2 text-sm text-black bg-gray-100 border border-white rounded-lg sm:w-1/2 sm:p-3 sm:text-base focus:outline-none focus:ring-2 focus:ring-white"
                      placeholder="Enter your first name *"
                      value={formData.firstName}
                      onChange={handleFirstNameChange}
                    />

                    <input
                      type="text"
                      className="w-full p-2 text-sm text-black bg-gray-100 border border-white rounded-lg sm:w-1/2 sm:p-3 sm:text-base focus:outline-none focus:ring-2 focus:ring-white"
                      placeholder="Enter your last name *"
                      value={formData.lastName}
                      onChange={handleLastNameChange}
                    />
                  </div>

                  <div className="mt-4">
                    <PhoneInput
                      type="tel"
                      country={"us"}
                      placeholder="Enter your phone number *"
                      value={formData.phoneNumber}
                      onChange={handlePhoneNumberChange}
                      containerClass="w-full text-black font-inter"
                      inputStyle={{
                        width: "100%",
                        color: "#181717",
                      }}
                    />
                  </div>

                  <div className="mt-3 sm:mt-4">
                    <select
                      className="w-full p-2 text-sm text-black bg-gray-100 border border-white rounded-lg sm:p-3 sm:text-base focus:outline-none focus:ring-2 focus:ring-white"
                      value={formData.country}
                      onChange={handleCountryChange}
                    >
                      <option value="" disabled>
                        Select your country *
                      </option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="United States">United States</option>
                      <option value="United Arab Emirates">
                        United Arab Emirates
                      </option>
                      <option value="Singapore">Singapore</option>
                      <option value="Hong Kong">Hong Kong</option>
                      <option value="Australia">Australia</option>
                      <option value="Canada">Canada</option>
                      <option value="Germany">Germany</option>
                      <option value="France">France</option>
                      <option value="Japan">Japan</option>
                      <option value="China">China</option>
                      <option value="India">India</option>
                      <option value="Brazil">Brazil</option>
                      <option value="South Africa">South Africa</option>
                      <option value="Saudi Arabia">Saudi Arabia</option>
                      <option value="Qatar">Qatar</option>
                      <option value="Switzerland">Switzerland</option>
                      <option value="Netherlands">Netherlands</option>
                      <option value="Sweden">Sweden</option>
                      <option value="Norway">Norway</option>
                      <option value="Denmark">Denmark</option>
                      <option value="Finland">Finland</option>
                      <option value="Italy">Italy</option>
                      <option value="Spain">Spain</option>
                      <option value="Portugal">Portugal</option>
                      <option value="Belgium">Belgium</option>
                      <option value="Austria">Austria</option>
                      <option value="Ireland">Ireland</option>
                      <option value="New Zealand">New Zealand</option>
                      <option value="Malaysia">Malaysia</option>
                      <option value="Thailand">Thailand</option>
                      <option value="South Korea">South Korea</option>
                      <option value="Russia">Russia</option>
                      <option value="Mexico">Mexico</option>
                      <option value="Argentina">Argentina</option>
                      <option value="Chile">Chile</option>
                    </select>
                  </div>

                  <div className="mt-3 text-center sm:mt-4">
                    <input
                      type="email"
                      className="w-full p-2 text-sm text-black bg-gray-100 border border-white rounded-lg sm:p-3 sm:text-base focus:outline-none focus:ring-2 focus:ring-white"
                      placeholder="Enter your email *"
                      value={formData.email}
                      onChange={handleEmailChange}
                    />
                    {emailError && (
                      <p className="mt-1 text-xs text-red-500 sm:mt-2 sm:text-sm">
                        {emailError}
                      </p>
                    )}
                  </div>

                  {error && (
                    <p className="mt-1 text-xs text-red-500 sm:mt-2 sm:text-sm">
                      {error}
                    </p>
                  )}

                  <div className="flex justify-between mt-4 sm:mt-6">
                    <button
                      onClick={prevStep}
                      className="px-4 py-2 text-sm font-bold text-white bg-gray-500 rounded-lg shadow-lg sm:px-6 sm:py-3 sm:text-lg hover:bg-gray-600"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleSubmit}
                      className={`px-4 py-2 sm:px-6 sm:py-3 text-sm sm:text-lg font-bold text-white rounded-lg shadow-lg ${
                        isLoading
                          ? "bg-gray-500"
                          : "bg-orange-500 hover:bg-orange-600"
                      }`}
                    >
                      {isLoading ? "Submitting..." : "Get my Estimate"}
                    </button>
                  </div>
                </div>
              )}

              {step === 6 && submitted && (
                <div className="fade-in">
                  <h1 className="text-xl font-bold sm:text-2xl md:text-3xl">
                    Thank you for sharing your information. Our business
                    consultant will contact you shortly and will email you the
                    best suitable quote.
                  </h1>
                  <p className="mt-2 text-sm text-gray-200 sm:mt-4 sm:text-lg">
                    Our advisor will contact you shortly.
                  </p>
                  <div className="mt-4 text-center sm:mt-6">
                    <button
                      onClick={onClose}
                      className="px-4 py-2 text-sm font-bold text-white bg-blue-600 rounded-lg shadow-lg sm:px-6 sm:py-3 sm:text-lg hover:bg-blue-700"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PopUp;

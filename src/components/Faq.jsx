// import React, { useState, useEffect, useRef } from "react";
// import { Transition } from "@headlessui/react";

// const sections = [
//   {
//     title: "What is bullion?",
//     content: (
//       <p>
//         Bullion powered by Hindustan Platinum Pvt Ltd is an investment platform
//         that provides 24/7 access to buy, sell and gift precious metals online
//         like Gold, Platinum, Palladium and Silver on the go.
//       </p>
//     ),
//   },
//   {
//     title: "What are the benefits of buying precious metals?",
//     content: (
//       <ul>
//         <li>
//           Bullion Pvt Ltd is an investment platform that enables an individual
//           to invest in key precious metals. This revolutionary platform offers
//           an unparalleled opportunity for an individual to buy and sell, gift
//           and invest in SIP in four precious metals (Gold, Silver, Platinum and
//           Palladium), with a minimal investment of just Rs. 100, at
//           international spot prices fetched real-time from globally trusted data
//           providers.
//         </li>
//         <li>
//           Bullion assures your investment is backed by physical metal which is
//           kept in a top of the line secured and insured SEBI-regulated vaults. A
//           distinctive feature of Bullion is its self-regulated model where a
//           customer’s precious metal and funds are secured wherein the customer
//           funds are held in an escrow bank account.
//         </li>
//         <li>
//           Bullion is powered by Hindustan Platinum Pvt Ltd. which has 60 plus
//           years of experience in refining precious metals accredited by LBMA
//           (London Bullion Market Association) and LLPM (London Platinum and
//           Palladium Market) for Good Delivery. We at Bullion assure you that
//           your investment is in safe hands and grows with each passing day.
//         </li>
//       </ul>
//     ),
//   },
//   {
//     title: "Can minors buy digital metal online?",
//     content: (
//       <p>
//         Any individual below the age of 18 is not eligible to buy or sell
//         precious metals online.
//       </p>
//     ),
//   },
//   {
//     title: "What are the eligibility criteria’s for registering in Bullion?",
//     content: (
//       <p>
//         Any Indian resident with a bank account, a valid PAN Card and an Aadhar
//         Card (optional) is eligible to enroll in Bullion.
//       </p>
//     ),
//   },
//   {
//     title: "Is it mandatory to upload my PAN card?",
//     content: (
//       <p>
//         No, a PAN card is not necessary for signup but it will be prompted at
//         the time of first purchase.
//       </p>
//     ),
//   },
//   {
//     title:
//       "What is the minimum & maximum amount needed to buy metals on Bullion?",
//     content: (
//       <p>
//         The minimum amount of purchase is ₹100. There is no limit on the maximum
//         amount as long as KYC requirements are complied with. The SIP plan can
//         be initiated with a minimum investment of 100 Rupees while accommodating
//         a maximum investment limit of 99,999 Rupees with an option to invest in
//         either weekly or monthly intervals.
//       </p>
//     ),
//   },
// ];

// const FAQComponent = () => {
//   const [openSectionIndex, setOpenSectionIndex] = useState(null);
//   const sectionRefs = useRef([]);
//   const [activeIndex, setActiveIndex] = useState(null);

//   const toggleSection = (index) => {
//     setOpenSectionIndex(openSectionIndex === index ? null : index);
//   };

//   useEffect(() => {
//     sectionRefs.current = sectionRefs.current.slice(0, sections.length);

//     const observerOptions = {
//       root: null,
//       rootMargin: "0px",
//       threshold: 0.1,
//     };

//     const observer = new IntersectionObserver((entries) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           const index = sectionRefs.current.indexOf(entry.target);
//           setActiveIndex(index);
//         }
//       });
//     }, observerOptions);

//     sectionRefs.current.forEach((section) => {
//       if (section) {
//         observer.observe(section);
//       }
//     });

//     return () => {
//       observer.disconnect();
//     };
//   }, []);

//   return (
//     <div className="flex items-center justify-center min-h-screen mt-20 mb-20 bg-gradient-to-r from-gray-50 to-gray-100">
//       <div className="w-full max-w-4xl p-8 mx-4 my-10 rounded-lg shadow-lg bg-gradient-to-r from-gray-100 to-gray-200 sm:mx-6 md:mx-8 lg:mx-10 xl:mx-12">
//         <h2 className="mb-8 text-4xl font-bold text-center text-blue-500">
//           General FAQs
//         </h2>
//         {sections.map((item, index) => (
//           <div key={index} className="mb-4">
//             <div
//               className={`flex justify-between items-center cursor-pointer p-4 rounded-md transition-all ${
//                 openSectionIndex === index ? "bg-blue-200" : "bg-white"
//               } shadow-md hover:shadow-lg`}
//               onClick={() => toggleSection(index)}
//             >
//               <h3 className="text-xl font-medium text-blue-500">
//                 {item.title}
//               </h3>
//               <span className="text-3xl text-blue-500">
//                 {openSectionIndex === index ? "-" : "+"}
//               </span>
//             </div>
//             <Transition
//               show={openSectionIndex === index}
//               enter="transition-opacity duration-300"
//               enterFrom="opacity-0"
//               enterTo="opacity-100"
//               leave="transition-opacity duration-300"
//               leaveFrom="opacity-100"
//               leaveTo="opacity-0"
//             >
//               <div className="p-4 mt-2 bg-white rounded-md shadow-inner">
//                 <span className="text-lg text-gray-700">{item.content}</span>
//               </div>
//             </Transition>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default FAQComponent;

import React, { useState } from "react";
import { useRouter } from "next/router";

const PopUp = ({ onClose }) => {
  const router = useRouter();
  const [showSlider, setShowSlider] = useState(false);
  const [step, setStep] = useState(1);
  const [selectedOption, setSelectedOption] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [country, setCountry] = useState("");
  const [email, setEmail] = useState("");

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    setError(""); // Clear error when input is provided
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
    setError(""); // Clear any error
  };

  const handleSubmit = () => {
    // Simulate the submission process
    if (firstName && lastName && phoneNumber && country && email) {
      setSubmitted(true); // Set submitted to true
      setStep(6); // Show the thank you message step
    } else {
      setError("Please fill out all the fields.");
    }
  };

  const handleRedirectToHome = () => {
    router.push("/");
  };
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    // Regular expression to check if the email contains '@gmail.com'
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    // Check if the email matches the regex
    if (!emailRegex.test(value) && value !== "") {
      setEmailError("Please enter a valid Gmail address.");
    } else {
      setEmailError("");
    }
  };
  
  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-10 bg-black bg-opacity-50 mt-14">
        {/* Popup Container */}
        <div className="relative w-[90%] md:w-[80%] lg:w-[60%] max-w-5xl bg-white rounded-lg shadow-xl overflow-hidden">
          {/* Fixed Logo in Top Left Corner */}
          <div className="absolute z-50 top-6 left-8">
            <img
              src="/BUSINESS_WORLD_WHITE_CORRECTED.png"
              alt="Business World Logo"
              className="h-10 md:h-12"
            />
          </div>

          <div
            className=" bg-cover bg-center h-[500px] md:h-[580px] flex items-center text-white px-6 md:px-16  -mt-20"
            style={{ backgroundImage: "url('/abouts.jpg')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-l from-[#26B351] to-[#1982C5] opacity-80"></div>
            <button
              onClick={onClose}
              className="absolute p-1 text-white transition bg-black rounded-sm top-4 right-4 hover:bg-gray-600"
            >
              ✖
            </button>
            {!showSlider ? (
              <div className="relative z-10 w-full mt-20 text-center transition-all duration-500 md:text-left">
                <h1 className="text-3xl font-bold md:text-5xl">
                  Get a Setup Plan for Your Business!
                </h1>
                <p className="mt-4 text-lg text-gray-200 md:text-xl">
                  Starting a business in the UK, US, UAE, or Singapore? Get an
                  estimate based on your business needs. Fill out a quick form
                  and explore your best options!
                </p>

                <div className="mt-6">
                  <button
                    onClick={() => setShowSlider(true)}
                    className="px-6 py-3 text-lg font-bold text-white transition bg-orange-500 rounded-lg shadow-lg hover:bg-orange-600"
                  >
                    Get estimate now
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative z-10 w-full mt-32 text-center transition-all duration-500 md:text-left">
                
                {step === 4 && (
                  <div className="fade-in">
                    <h1 className="text-2xl font-bold md:text-4xl">
                      Which country do you want to setup your business in?
                    </h1>
                    <div className="grid grid-cols-2 gap-4 mt-5 text-center">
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
                          className={`px-6 py-3 transition border border-white rounded-lg ${
                            selectedOption === option
                              ? "bg-white text-black font-bold"
                              : "hover:bg-white hover:text-black"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>

                    {error && <p className="mt-2 text-red-500">{error}</p>}

                    <div className="flex justify-between mt-6">
                      <button
                        onClick={prevStep}
                        className="px-6 py-3 text-lg font-bold text-white bg-gray-500 rounded-lg shadow-lg hover:bg-gray-600"
                      >
                        Back
                      </button>
                      <button
                        onClick={nextStep}
                        className="px-6 py-3 text-lg font-bold text-white bg-orange-500 rounded-lg shadow-lg hover:bg-orange-600"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div className="fade-in">
                    <h1 className="text-3xl font-bold md:text-3xl">
                      Choose your business activity to start your business setup
                      cost estimate.
                    </h1>
                    <p className="mt-2 text-gray-300 text-md">
                      Select your business activity to determine the ideal
                      location, license, and estimated setup cost.
                    </p>

                    {/* Dropdown Wrapper */}
                    <div className="relative mt-6 text-center">
                      <div className="relative inline-block w-full">
                        <select
                          className="w-full p-4 text-black bg-white border border-gray-300 rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
                          value={selectedOption}
                          onChange={(e) => handleOptionSelect(e.target.value)} // Update selected option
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
                              className="p-4 bg-transparent"
                            >
                              {option}
                            </option>
                          ))}
                        </select>

                        {/* Custom Downward Arrow Icon */}
                        <div className="absolute inset-y-0 flex items-center pointer-events-none right-4">
                          ▼
                        </div>
                      </div>
                    </div>

                    {/* Show Textarea when "Other" is selected */}
                    {selectedOption === "Other" && (
                      <div className="mt-6">
                        <textarea
                          className="w-full p-4 text-black bg-transparent border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          rows="4"
                          placeholder="Please specify your business activity..."
                          onChange={(e) => setSelectedOption(e.target.value)} // Handle custom message input
                          value={selectedOption} // Ensure the value is controlled by state
                        />
                      </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex justify-between mt-6">
                      <button
                        onClick={prevStep}
                        className="px-6 py-3 text-lg font-bold text-white bg-gray-500 rounded-lg shadow-lg hover:bg-gray-600"
                      >
                        Back
                      </button>
                      <button
                        onClick={nextStep}
                        className="px-6 py-3 text-lg font-bold text-white bg-orange-500 rounded-lg shadow-lg hover:bg-orange-600"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="fade-in">
                    {/* Heading */}
                    <h1 className="text-2xl font-bold md:text-4xl font-rajdhani">
                      What is your main reason for setting up a company?
                    </h1>

                    {/* Subtitle */}
                    <p className="text-gray-300 text-md">
                      This will help us determine the potential type of company
                      structure you will need for your company.
                    </p>

                    {/* Options for Reason */}
                    <div className="grid grid-cols-2 gap-4 mt-3 text-center">
                      {[
                        "New company formation",
                        "Expansion plan (ie. new branch or franchise)",
                        "Company relocation",
                        "Visa purposes only",
                      ].map((option) => (
                        <button
                          key={option}
                          onClick={() => handleOptionSelect(option)}
                          className={`px-6 py-3 transition border border-white rounded-lg ${
                            selectedOption === option
                              ? "bg-white text-black font-bold"
                              : "hover:bg-white hover:text-black"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>

                    {/* Country Selection (Your existing code) */}

                    {error && <p className="mt-2 text-red-500">{error}</p>}

                    <div className="flex justify-between mt-4">
                      <button
                        onClick={prevStep}
                        className="px-6 py-2 text-lg font-bold text-white bg-gray-500 rounded-lg shadow-lg hover:bg-gray-600"
                      >
                        Back
                      </button>
                      <button
                        onClick={nextStep}
                        className="px-6 py-3 text-lg font-bold text-white bg-orange-500 rounded-lg shadow-lg hover:bg-orange-600"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="fade-in">
                    {/* Heading */}
                    <h1 className="text-2xl font-bold md:text-4xl">
                      When do you plan to start your business?{" "}
                    </h1>

                    {/* Subtitle */}

                    {/* Options for Reason */}
                    <div className="grid grid-cols-2 gap-4 mt-10 text-center">
                      {["This Month", "Next Month", "3 Months", "6 Months"].map(
                        (option) => (
                          <button
                            key={option}
                            onClick={() => handleOptionSelect(option)}
                            className={`px-6 py-3 transition border border-white rounded-lg ${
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

                    {/* Country Selection (Your existing code) */}

                    {error && <p className="mt-2 text-red-500">{error}</p>}

                    <div className="flex justify-between mt-6">
                      <button
                        onClick={prevStep}
                        className="px-6 py-3 text-lg font-bold text-white bg-gray-500 rounded-lg shadow-lg hover:bg-gray-600"
                      >
                        Back
                      </button>
                      <button
                        onClick={nextStep}
                        className="px-6 py-3 text-lg font-bold text-white bg-orange-500 rounded-lg shadow-lg hover:bg-orange-600"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div className="fade-in">
                    <h1 className="text-3xl font-bold md:text-3xl">
                      Your business setup estimate is ready!
                    </h1>

                    {/* Name Fields - First Name & Last Name in One Line */}
                    <div className="flex justify-between mt-4 space-x-4 text-center">
                      {/* First Name Field */}
                      <input
                        type="text"
                        className="w-1/2 p-3 text-black bg-transparent border border-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
                        placeholder="Enter your first name..."
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                      />

                      {/* Last Name Field */}
                      <input
                        type="text"
                        className="w-1/2 p-3 text-black bg-transparent border border-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
                        placeholder="Enter your last name..."
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                      />
                    </div>

                    {/* Phone Number Field */}
                    <div className="mt-6 text-center">
                      <input
                        type="tel"
                        className="w-full p-3 text-black bg-transparent border border-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
                        placeholder="Enter your phone number..."
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                      />
                    </div>

                    {/* Country Dropdown */}
                    <div className="mt-6 text-center">
                      <select
                        className="w-full p-3 text-black bg-transparent border border-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                      >
                        <option value="" disabled>
                          Select your country
                        </option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="United States">United States</option>
                        <option value="United Arab Emirates">
                          United Arab Emirates
                        </option>
                        <option value="Singapore">Singapore</option>
                        <option value="Hong Kong">Hong Kong</option>
                      </select>
                    </div>

                    {/* Email Field */}
                    <div className="mt-6 text-center">
                      <input
                        type="email"
                        className="w-full p-3 text-black bg-transparent border border-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
                        placeholder="Enter your email..."
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    {/* Error Message */}
                    {error && <p className="mt-2 text-red-500">{error}</p>}

                    {/* Submit Button */}
                    <div className="flex justify-between mt-6">
                      <button
                        onClick={prevStep}
                        className="px-6 py-3 text-lg font-bold text-white bg-gray-500 rounded-lg shadow-lg hover:bg-gray-600"
                      >
                        Back
                      </button>
                      <button
                        onClick={handleSubmit}
                        className="px-6 py-3 text-lg font-bold text-white bg-green-500 rounded-lg shadow-lg hover:bg-green-600"
                      >
                        Get my Estimate
                      </button>
                    </div>
                  </div>
                )}

                {step === 6 && submitted && (
                  <div className="fade-in">
                    <h1 className="text-3xl font-bold md:text-3xl">
                      Thank you for sharing your details with us.
                    </h1>
                    <p className="mt-4 text-lg text-gray-200 md:text-xl">
                      Our advisor will contact you shortly.
                    </p>
                    <div className="mt-6 text-center">
                      <button
                        onClick={onClose}
                        className="px-6 py-3 text-lg font-bold text-white bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700"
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
    </>
  );
};

export default PopUp;

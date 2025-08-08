import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import React, { useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "aos/dist/aos.css";

const Servicescontactform = () => {
  const [loading, setLoading] = useState(false);
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+1");
  const [selectedCountry, setSelectedCountry] = useState(""); // State to store selected country

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);

    const fullName = e.target.fullName.value;
    const phoneNumber = countryCode + phone;
    const email = e.target.email.value;
    const message = e.target.message.value;

    const formData = new FormData();
    formData.append("name", fullName);
    formData.append("email", email);
    formData.append("phone", phoneNumber);
    formData.append("message", message);
    formData.append("country", selectedCountry); // Append selected country

    try {
      await fetch("https://rbkbusinessworld.com/api/email_inquiry.php", {
        method: "POST",
        body: formData,
      });
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setLoading(false);
      e.target.reset();
    }
  };

  return (
    <>
      <div
        className=""
        data-aos="fade-up"
      >
        <h3 className="text-2xl  font-semibold font-inter text-black mb-4 mt-4 2xl:mt-12 [text-shadow:2px_2px_4px_rgba(255,255,255,0.8)]">
 Request for Our Free <br></br>  Consultation
        </h3>

                <form onSubmit={sendEmail} className="space-y-3 2xl:space-y-6">
                    <input
                        type="text"
                        name="fullName"
                        placeholder="Type full name"
                        required
                        className="w-[300px] 2xl:w-[800px] rounded-md   p-2 text-gray-900 border border-gray-300  font-inter"
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email address"
                        required
                        className="w-[300px] 2xl:w-[800px] rounded-md   p-2 text-gray-900 border border-gray-300  font-inter"
                    />
                    <PhoneInput
                        country={"us"}
                        value={phone}
                        onChange={(phone) => setPhone(phone)}
                        containerClass="w-full"
                         className="w-full text-black font-inter"
                    />
                    <select
                        name="country"
                        required
                        className="w-[300px] 2xl:w-[800px] rounded-md  p-2 text-gray-900 border border-gray-300  font-inter"
                        onChange={(e) => setSelectedCountry(e.target.value)} // Capture selected country
                    >
                        <option value="" disabled selected>
                            Select Country Name
                        </option>
                        <option value="United States of America">United States of America</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="United Arab Emirates">United Arab Emirates</option>
                        <option value="Singapore">Singapore</option>
            
                        <option value="Hong Kong">Hong Kong</option>
                    </select>
                    <textarea
                        name="message"
                        placeholder="Type your message"
                        required
                        className="w-[300px] 2xl:w-[800px] rounded-md  p-1 text-gray-900 border border-gray-300  font-inter"
                    ></textarea>
                    <button
                        type="submit"
                        disabled={loading}
                        className="relative w-[300px] 2xl:w-[800px] rounded-sm  bg-gradient-to-r from-[#98CA49] to-[#2FAFD1]  hover:bg-gradient-to-r hover:from-[#b4ea68] hover:to-[#4EB6A8] text-white font-bold py-2  transition duration-200 hover:bg-[#1A81C5] disabled:opacity-50 mt-2 font-inter focus:ring-4 focus:ring-white"
                    >
                        {loading ? (
                            <div className="flex items-center justify-center gap-2">
                                <div className="w-5 h-5 border-2 border-white rounded-full border-t-transparent animate-spin"></div>
                                <span>Submitting...</span>
                            </div>
                        ) : (
                            "Submit"
                        )}
                    </button>
                </form>
            </div>
        </>
    );
};

export default Servicescontactform;

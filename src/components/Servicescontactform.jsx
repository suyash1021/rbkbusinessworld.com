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
        className="sticky top-20 bg-gradient-to-l from-[#26B351] to-[#1983C6] text-white p-6   rounded-2xl max-w-md sm:w-[350px] h-auto md:h-[510px] shadow-lg"
        data-aos="fade-up"
      >
        <h3 className="text-2xl sm:text-3xl font-bold text-black mb-4 mt-4 [text-shadow:2px_2px_4px_rgba(255,255,255,0.8)] font-rajdhani text-center md:text-left">
          Talk to Our Experts
        </h3>

                <form onSubmit={sendEmail} className="space-y-3">
                    <input
                        type="text"
                        name="fullName"
                        placeholder="Type full name"
                        required
                        className="w-full p-2 rounded-xl text-gray-900 h-12 border border-gray-300 font-inter"
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email address"
                        required
                        className="w-full p-2 rounded-xl text-gray-900 h-12 border border-gray-300 font-inter"
                    />
                    <PhoneInput
                        country={"us"}
                        value={phone}
                        onChange={(phone) => setPhone(phone)}
                        containerClass="w-full"
                        className="w-full  text-black font-inter"
                    />
                    <select
                        name="country"
                        required
                        className="w-full p-2 rounded-xl text-black h-12 border border-gray-300 font-inter"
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
                        className="w-full p-2 rounded-xl text-gray-900 h-24 border border-gray-300 font-inter"
                    ></textarea>
                    <button
                        type="submit"
                        disabled={loading}
                        className="relative w-full bg-blue-600 text-white font-bold py-2 rounded-xl h-12 transition duration-200 hover:bg-[#1A81C5] disabled:opacity-50 mt-2 font-inter focus:ring-4 focus:ring-white"
                    >
                        {loading ? (
                            <div className="flex items-center justify-center gap-2">
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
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

import { useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";

import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
// Ensure you have a Modal component

const ContactsForm = () => {
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);

    const fullName = e.target.fullName.value;
    const phoneNumber = phone;

    const formData = new FormData();
    formData.append("name", fullName);
    formData.append("email", e.target.email.value);
    formData.append("phone", phoneNumber);
    formData.append("country", country);
    formData.append("message", e.target.message.value);

    try {
      const res = await fetch("https://rbkbusinessworld.com/api/email_inquiry.phpp", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        setNotification({
          type: "success",
          message: `Thank you ${fullName} for connecting with us! Our team will contact you soon.`,
        });
      } else {
        setNotification({
          type: "error",
          message: "Failed to send message. Please try again later.",
        });
      }
    } catch (error) {
      setNotification({
        type: "error",
        message:
          "An error occurred while sending mail. Please try again later.",
        message:
          "An error occurred while sending mail. Please try again later.",
      });
    } finally {
      setLoading(false);
      e.target.reset();
      setShowModal(true);
    }
  };
  const faqs = [
    {
      question:
        "What services does Business World Consultancy provide for global business registration?",
      answer:
        "We assist with end-to-end business registration, including company formation, legal documentation and compliance guidance.",
    },
    {
      question:
        "How can I start the process of registering my business internationally?",
      answer:
        "Begin by consulting our experts, selecting a jurisdiction and submitting necessary documentation. Our team will guide you at every step.",
    },
    {
      question:
        "How long does it take to register a company with Business World Consultancy?",
      answer:
        "Registration time varies based on location and requirements, but typically takes between 5 to 15 business days.",
    },
    {
      question: "How quickly will my query be resolved?",
      answer:
        "Most inquiries are addressed within 24 to 48 hours, ensuring a smooth and efficient support experience.",
    },
    {
      question: "Where can I submit my details for company formation?",
      answer:
        "You can submit your details via our online form, emailor by contacting our customer support team for assistance.",
    },
    {
      question:
        "Does Business World Consultancy provide ongoing support after registration?",
      answer:
        "Yes, we offer post-registration services including tax filing, compliance, bookkeeping and legal advisory to keep your business running smoothly.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleAnswer = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <div
        data-aos="fade-right"
        className="flex flex-col md:flex-col xl:flex-row justify-between items-center py-10  px-4 md:px-8 lg:px-16"
      >
        {/* Left Side Text */}
        <div className="w-full md:w-full xl:w-1/3 lg:w-1/3 mt-0 xl:mb-20 md:mb-0 ">
          <p className="mb-2 text-3xl xl:text-6xl font-rajdhani font-bold lg:text-5xl  text-black">
            Contact our business team
          </p>
          <p className="mb-10 text-xl xl:text-xl font-arimo  lg:text-5xl  text-black">
            We take pride in eliminating the complexities of setting up
            businesses worldwide for our clients.
          </p>
        </div>

        {/* Right Side Form Box */}
        <div
          data-aos=""
          className="w-full md:w-full max-w-3xl bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] border rounded-lg shadow-lg"
        >
          <div className="flex flex-col md:flex-row p-6">
            <div className="w-full md:w-1/2 p-4">
              <h2 className="text-xl font-semibold font-rajdhani mb-4">
                Get In Touch
              </h2>
              <form onSubmit={sendEmail} className="space-y-4">
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Your Name*"
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                />
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Your Email*"
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                />
                <PhoneInput
                  country="us"
                  value={phone}
                  onChange={setPhone}
                  inputClass="w-full p-2 border border-gray-300 rounded-md"
                  required
                />
                <select
                  id="country"
                  name="country"
                  className="w-full p-2 border border-gray-300 rounded-md"
                  onChange={(e) => setCountry(e.target.value)}
                  required
                >
                  <option value="">Select Country*</option>
                  <option value="USA">USA</option>
                  <option value="UK">UK</option>
                  <option value="UAE">United Arab Emirates</option>
                  <option value="Singapore">Singapore</option>
                  <option value="Hong Kong">Hong Kong</option>
                </select>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Your Message..."
                  className="w-full p-2 border border-gray-300 rounded-md"
                  rows="4"
                  required
                />
                <div className="text-center">
                  <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-2 font-rajdhani font-semibold rounded-md hover:bg-blue-500 transition"
                  >
                    {loading ? "Sending..." : "Apply Now"}
                  </button>
                </div>
              </form>
            </div>

            <div className="  md:w-1/2">
              <img
                src="/contact.png"
                alt="Contact Us"
                className="w-full h-full object-cover rounded-r-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactsForm;

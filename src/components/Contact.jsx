import { useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";

import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import Modal from "./Modal"; // Ensure you have a Modal component

const ContactForm = () => {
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
      const res = await fetch(
        "https://rbkbusinessworld.com/api/email_inquiry.php",
        {
          method: "POST",
          body: formData,
        }
      );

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
        "Most inquiries are addressedS within 24 to 48 hours, ensuring a smooth and efficient support experience.",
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
        className="relative bg-cover bg-center h-[400px] md:h-[500px] lg:h-[600px] flex items-center mt-14"
        style={{ backgroundImage: "url('/contactus.jpg')" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="relative z-10 max-w-4xl px-6 mx-auto text-center md:px-12"></div>
      </div>

      <div
        data-aos="fade-up"
        className="flex-col items-center justify-between px-4 py-6 xl:flex lg:flex md:flex-row xl:min-h-screen lg:min-h-screen xl:py-24 lg:py-24 md:py-10 md:px-8 lg:px-16"
      >
        <div className="w-full mb-5 xl:w-1/3 lg:w-1/3 xl:mb-20 md:pr-8">
          <p className="mb-2 text-2xl font-bold text-black xl:text-6xl font-rajdhani lg:text-6xl">
            Contact our business team
          </p>
          <p className="mb-2 text-black xl:text-xl font-arimo lg:text-xl">
            We take pride in eliminating the complexities of setting up
            businesses worldwide for our clients.
          </p>
        </div>

        <div
          data-aos="fade-up"
          className="w-full md:w-full max-w-3xl bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] border rounded-lg shadow-lg"
        >
          <div className="flex flex-col p-6 md:flex-row">
            <div className="w-full p-4 md:w-1/2">
              <h2 className="mb-4 text-xl font-semibold font-rajdhani">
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
                    className="w-full py-2 font-semibold text-white transition bg-green-600 rounded-md font-rajdhani hover:bg-blue-500"
                  >
                    {loading ? "Sending..." : "Apply Now"}
                  </button>
                </div>
              </form>
            </div>

            <div className=" md:block md:w-1/2">
              <img
                src="/contact.png"
                alt="Contact Us"
                className="object-cover w-full h-full rounded-r-lg"
              />
            </div>
          </div>
        </div>
      </div>

      <div data-aos="zoom-in" className="pb-5 mt-0 ">
        <div className="mt-0  xl:mt-20 md:mt-0">
          <a className="block py-4 mb-2 text-2xl font-bold text-center xl:text-5xl font-rajdhani md:text-4xl lg:text-5xl xl:mb-5">
            Where to find Us
          </a>
        </div>

        <div
          data-aos="zoom-in"
          className="flex flex-col items-center justify-center p-5 mt-5 xl:mb-20 lg:mb-20"
        >
          <div className="w-full  bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] sm:w-3/4 lg:w-1/2 h-80 p-8  rounded-lg shadow-md border transform transition-transform duration-500 hover:scale-105 flex flex-col">
            <div className="flex items-center">
              <img
                src="UAE.jpg"
                alt="UAE Flag"
                className="w-24 h-24 rounded-full sm:w-16 sm:h-20 md:w-24 md:h-24 "
              />
              <h2 className="ml-5 text-xl font-bold font-rajdhani">
                UNITED ARAB EMIRATES
              </h2>
            </div>

            <div className="space-y-1 mt-7 xl:space-y-2 lg:space-y-2">
              <p className="flex items-center text-sm text-black">
                <span className="text-sm hover:underline hover:text-blue-500">
                  <a className="text-[18px] font-rajdhani font-bold">
                    RBK Consultancy Services LLC
                  </a>
                </span>
              </p>
              <p className="text-gray-black  text-[15px] flex">
                <FaMapMarkerAlt className="w-4 h-4 mt-2 mr-2 text-black hover:text-blue-500" />
                <a
                  href="https://maps.app.goo.gl/zV5AyNTnaXTD2gFt8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline xl:w-3/5 lg:w-3/5 hover:text-blue-500"
                >
                  Office- #1414, Tamani Arts Office, Business Bay, Dubai, United
                  Arab Emirates.
                </a>
              </p>

              <p className="text-black text-[15px] flex items-center">
                <FaPhoneAlt className="mr-2 text-black hover:text-blue-500" />
                <span className="text-black hover:underline hover:text-blue-500">
                  +971 50 8791777
                </span>
              </p>
              <p className="text-black text-[15px] flex items-center">
                <FaEnvelope className="mr-2 text-black hover:text-blue-500" />
                <span className="hover:underline hover:text-blue-500">
                  info@rbkbusinessworld.com
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div data-aos="zoom-in" className="">
        <a className="block py-4 text-2xl font-bold text-center xl:text-5xl md:text-4xl font-rajdhani lg:text-5xl xl:mb-5">
          Our Global Presence
        </a>
      </div>

      <div
        data-aos="zoom-in"
        className="grid justify-center grid-cols-1 gap-6 px-6 py-10 md:grid-cols-2 xl:px-14"
      >
        <div className="w-full p-6 bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2]  rounded-lg transform transition-transform duration-500 hover:scale-105 shadow-lg flex flex-col">
          <div className="flex items-start justify-start">
            <img
              src="https://flagcdn.com/in.svg"
              alt="India Flag"
              className="object-cover w-12 h-12 rounded-full sm:w-12 sm:h-20 md:w-12 md:h-12"
            />
            <h2 className="mt-3 ml-5 text-xl font-bold font-rajdhani">INDIA</h2>
          </div>

          <div className="mt-4 space-y-2">
            <p className="flex items-center text-sm text-black">
              <span className="text-sm hover:underline hover:text-blue-500">
                <a className="text-[18px]  font-rajdhani  font-bold">
                  RBK Consultancy Services LLP
                </a>
              </span>
            </p>
            <p className="flex items-center text-xs text-black sm:text-sm md:text-base"></p>
            <p className="flex items-center mt-1 text-xs text-black sm:text-sm md:text-base">
              <FaMapMarkerAlt className="w-4 h-4 mr-2 text-black hover:text-blue-500" />
              <a
                href="https://www.google.com/maps?q=Maker+Chambers+3,+Nariman+Point,+Mumbai,+400021,+India"
                target="_blank"
                className="hover:underline xl:w-3/5 lg:w-3/5 hover:text-blue-500"
              >
                Office- #704-07 Maker Chambers -V, Nariman Point, Mumbai 400
                021, India
              </a>
            </p>
            <p className="flex items-center mt-1 text-xs text-black hover:text-blue-500 sm:text-sm md:text-base">
              <FaPhoneAlt className="mr-2 text-black hover:text-blue-500" />
              <a
                href="tel:+91 7498843839"
                className="text-black hover:text-blue-500 hover:underline"
              >
                +91 7498843839
              </a>
            </p>
            <p className="flex items-center mt-1 text-xs text-black sm:text-sm md:text-base">
              <FaEnvelope className="mr-2 hover:underline hover:text-blue-500" />
              <a className="hover:underline hover:text-blue-500">
                info@rbkbusinessworld.com
              </a>
            </p>
          </div>
        </div>
        <div className="w-full p-8 bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2]  rounded-lg transform transition-transform duration-500 hover:scale-105 shadow-lg flex flex-col">
          <div className="flex items-center">
            <img
              src="https://flagcdn.com/us.svg"
              alt="US Flag"
              className="object-cover w-12 h-12 rounded-full"
            />
            <h2 className="ml-5 text-xl font-bold font-rajdhani">
              UNITED STATES OF AMERICA
            </h2>
          </div>
          <div className="mt-4 space-y-3">
            <p className="flex items-center text-sm text-black">
              <span className="text-sm hover:underline hover:text-blue-500">
                <a className="text-[18px]  font-rajdhani  font-bold">
                  RBK Consultancy Services LLC
                </a>
              </span>
            </p>
            <p className="text-black text-[15px] flex">
              <FaMapMarkerAlt className="w-4 h-4 mt-2 mr-2 text-black hover:text-blue-500" />
              <span className="hover:underline xl:w-3/6 lg:w-3/6 hover:text-blue-500">
                Office- #1065 675 3rd Avenue FRNT C New York, NY 10017 United
                States
              </span>
            </p>
            <p className="text-black text-[15px] flex items-center">
              <FaPhoneAlt className="mr-2 text-black hover:text-blue-500" />
              <span className="text-black hover:underline hover:text-blue-500">
              +1 (929) 309-1457
              </span>
            </p>
            <p className="text-black text-[15px] flex items-center">
              <FaEnvelope className="mr-2 text-black hover:text-blue-500" />
              <span className="hover:underline hover:text-blue-500">
                info@rbkbusinessworld.com
              </span>
            </p>
          </div>
        </div>

        <div className="w-full p-8 bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2]  rounded-lg transform transition-transform duration-500 hover:scale-105 shadow-lg flex flex-col">
          <div className="flex items-center">
            <img
              src="https://flagcdn.com/gb.svg"
              alt="UK Flag"
              className="object-cover w-12 h-12 rounded-full"
            />
            <h2 className="ml-5 text-xl font-bold font-rajdhani">
              UNITED KINGDOM
            </h2>
          </div>
          <div className="mt-4 space-y-3">
            <p className="flex items-center text-sm text-black">
              <span className="text-sm hover:underline hover:text-blue-500">
                <a className="text-[18px]  font-rajdhani  font-bold">
                  RBK Consultancy Services Limited
                </a>
              </span>
            </p>
            <p className="text-black text-[15px] flex">
              <FaMapMarkerAlt className="w-4 h-4 mt-2 mr-2 text-black hover:text-blue-500" />
              <span className="hover:underline xl:w-2/5 lg:w-2/5 hover:text-blue-500">
                167-169 Great Portland Street London England W1W 5PF
              </span>
            </p>
            <p className="text-black text-[15px] flex items-center">
              <FaPhoneAlt className="mr-2 text-black hover:text-blue-500" />
              <span className="text-black hover:underline hover:text-blue-500">
                +44 7488818727
              </span>
            </p>
            <p className="text-black text-[15px] flex items-center">
              <FaEnvelope className="mr-2 text-black hover:text-blue-500" />
              <span className="hover:underline hover:text-blue-500">
                info@rbkbusinessworld.com
              </span>
            </p>
          </div>
        </div>

        <div className="w-full p-8 bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2]  rounded-lg transform transition-transform duration-500 hover:scale-105 shadow-lg flex flex-col">
          <div className="flex items-center">
            <img
              src="https://flagcdn.com/sg.svg"
              alt="Singapore Flag"
              className="object-cover w-12 h-12 rounded-full"
            />
            <h2 className="ml-5 text-xl font-bold font-rajdhani">SINGAPORE</h2>
          </div>
          <div className="mt-4 space-y-3">
            <p className="flex items-center text-sm text-black">
              <span className="text-sm hover:underline hover:text-blue-500">
                <a className="text-[18px]  font-rajdhani  font-bold">
                  RBK International Limited
                </a>
              </span>
            </p>
            <p className="text-black text-[15px] flex">
              <FaMapMarkerAlt className="w-4 h-4 mt-2 mr-2 text-black hover:text-blue-500" />
              <span className="hover:underline xl:w-3/5 lg:w-3/5 hover:text-blue-500">
                10 Anson Road, #22-02 International Plaza Singapore 079903.
              </span>
            </p>
            <p className="text-black text-[15px] flex items-center">
              <FaPhoneAlt className="mr-2 text-black hover:text-blue-500" />
              <span className="text-black hover:underline hover:text-blue-500">
                +65 85905379
              </span>
            </p>
            <p className="text-black text-[15px] flex items-center">
              <FaEnvelope className="mr-2 text-black hover:text-blue-500" />
              <span className="hover:underline hover:text-blue-500">
                info@rbkbusinessworld.com
              </span>
            </p>
          </div>
        </div>
      </div>
      <div
        data-aos="fade-up"
        data-aos-offset="300"
        data-aos-easing="ease-in-sine"
        class="xl:flex lg:flex flex-col md:flex-row items-center mt-10  mb-20 ml-6 mr-6 xl:ml-14 xl:mr-14 rounded-lg justify-between bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] text-black"
      >
        <div class="max-w-4xl p-4 ml-4 px-2">
          <h2 class="xl:text-5xl lg:text-5xl text-2xl font-bold mb-5 font-rajdhani ">
            Our Exceptional Features
          </h2>
          <p class="mb-2 font-arimo xl:text-xl lg:text-xl">
            Now, you can easily request a free quote online and receive a prompt
            response.
          </p>
          <p class="mb-2 font-arimo xl:text-xl lg:text-xl">
            Since our establishment in 2010, Business World has successfully
            assisted in the formation of over 2,500 businesses. Our Company
            Integration Manager ensures continuous support by managing business
            documentation and tracking the incorporation process.
          </p>
          <p class="xl:text-xl lg:text-xl font-arimo">
            With our exclusive membership plan, you can engage with a highly
            relevant audience, helping you expand and grow your new business.
          </p>
        </div>
        <div className="flex items-center justify-center h-full overflow-hidden xl:mt-8 lg:mt-8 md:mt-0">
          <img
            src="/bussinessgirl.png"
            alt="Feature Image"
            className="transform scale-x-[-1]  w-auto object-cover md:h-96 h-60 xl:h-auto lg:h-auto"
          />
        </div>
      </div>
      <div className="bg-gradient-to-bl py-10  from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] p-8 rounded-lg shadow-lg w-full max-w-6xl   mx-auto my-10">
        <h2 className="mb-8 text-2xl font-bold text-center text-black xl:text-4xl lg:text-4xl font-rajdhani">
          FAQ's
        </h2>
        <div>
          {faqs.map((faq, index) => (
            <div key={index} className="mb-4">
              <div
                className="flex items-center justify-between p-4 transition-all bg-white rounded-md shadow-md cursor-pointer hover:shadow-lg"
                onClick={() => toggleAnswer(index)}
              >
                <h3 className="text-black xl:text-xl lg:text-xl font-inter">
                  {faq.question}
                </h3>
                <span className="text-2xl text-black xl:text-3xl lg:text-3xl">
                  {openIndex === index ? "-" : "+"}
                </span>
              </div>
              {openIndex === index && (
                <div className="p-4 mt-2 bg-white rounded-md shadow-inner">
                  <p className="text-lg text-blue-500 font-arimo">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ContactForm;

import unitedstatesamerica from "@/pages/united-states-america";
import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaChartLine, FaPencilRuler, FaTruckLoading } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import { FaPlus, FaMinus, FaPlay } from "react-icons/fa";
import Servicescontactform from "@/components/Servicescontactform";
const benefits = [
  "Articles of Incorporation/Organization",
  "Operating Agreement or Bylaws",
  "Details of directors and shareholders/members",
  "Proof of registered office address",
  "EIN from the IRS",
];

const Unitedstatesamerica = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
  };
  const Singapores = [
    {
      image: "/client1.png",
      rating: 5,
      title: "Expert Guidance for Global Expansion",
      description:
        "RBK Business World provided invaluable insights for our international expansion. Their strategic consultation streamlined our entry into new markets with ease. Their expertise in compliance, taxation and operational setup made the process smooth and efficient.",
      author: "Alex Thompson",
      designation: "Founder, Global Ventures Ltd.",
    },
    {
      image: "/client2.png",
      rating: 5,
      title: "Seamless Business Setup Support",
      description:
        "From company registration to financial structuring, their team made our business setup process hassle-free. Their expertise in legal compliance and market entry is unmatched! The continuous support and guidance they provide have been crucial in our success.",
      author: "Jessica Patel",
      designation: "CEO, Skyline Enterprises",
    },
    {
      image: "/client3.png",
      rating: 5,
      title: "Outstanding Financial Advisory Services",
      description:
        "Their financial advisory services helped us optimize our operations and reduce costs significantly. A reliable partner for any business looking to scale globally! Their deep knowledge of financial regulations and tax structures ensured we made informed decisions at every step.",
      author: "David Richardson",
      designation: "CFO, Innovate Solutions",
    },
    {
      image: "/client4.png",
      rating: 5,
      title: "The Best Business Consultancy",
      description:
        "RBK Business World team is knowledgeable, professional and highly responsive. Their tailored strategies gave us a competitive edge in a highly dynamic industry. Their proactive approach and customized business solutions have made a tremendous impact on our growth.",
      author: "Sophia Carter",
      designation: "Managing Director, Elite Strategies",
    },
    {
      image: "/client5.png",
      rating: 5,
      title: "Exceptional Market Research & Insights",
      description:
        "Their deep market research and industry insights helped us position our brand effectively. Thanks to their expert team, we made data-driven decisions that led to exponential growth. Their in-depth understanding of global market trends gave us a significant advantage over competitors.",
      author: "Olivia Bennett",
      designation: "Head of Business Strategy, Elevate Corp",
    },
  ];

  const services = [
    {
      title: "Federal Income Tax",
      icon: <FaChartLine className="text-purple-600 text-3xl" />,
    },
    {
      title: "State Income Tax",
      icon: <FaPencilRuler className="text-purple-600 text-3xl" />,
    },
    {
      title: "Employment Taxes",
      icon: <FaPencilRuler className="text-purple-600 text-3xl" />,
    },
  ];

  const faqItems = [
    {
      question:
        "What services do you offer for business registration in the USA?",
      answer:
        "We provide comprehensive services including company formation, business bank account setup, tax registration and ongoing business support.",
    },
    {
      question:
        "How should I start the procedure of registering my business in the USA?",
      answer:
        "You can start by choosing a business structure, selecting a business name and submitting the required documents. Business World will assist you in every step of the process.",
    },
    {
      question: "How long does it take to register a company in the USA?",
      answer:
        "The timeline depends on the state and type of business entity, but typically, registration can be completed within a few days to a few weeks.",
    },
    {
      question: "How long will it take to resolve my query?",
      answer:
        "Business World aims to respond to all inquiries within 24 to 48 hours, ensuring a smooth and efficient process.",
    },
    {
      question: "Where should I submit my details for company formation?",
      answer:
        "You can submit your details through our official website or contact our expert team for personalized assistance.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  const text = "Documents Required  ";
  const characters = text.split("");
  const radius = 100;

  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => prev + 1);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="relative w-full h-[350px] sm:h-[450px] md:h-[550px] lg:h-[650px] flex items-center mt-8 sm:mt-12">
        <div
          className="relative w-full h-full bg-cover bg-center before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-black before:opacity-20"
          data-aos="fade-down"
          style={{
            backgroundImage: `url('/usa-service-2.jpg')`,
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        </div>

        <div className="absolute top-4 left-2 sm:left-6 text-white text-xs sm:text-sm md:text-md font-inter mt-12 sm:mt-24">
          <a
            href="/"
            className="hover:underline hover:border hover:border-white hover:rounded-md text-white px-2 transition duration-300 font-rajdhani"
          >
            Home
          </a>{" "}
          &gt;
          <a
            href="/united-states-america"
            className="hover:underline text-white font-rajdhani ml-1"
          >
            United States America
          </a>
        </div>

        <div
          className="absolute text-white text-center sm:text-left md:ml-48 xl:ml-96 bg-black bg-opacity-50 p-2 sm:p-4 rounded-lg w-[90%] sm:w-auto mx-2 sm:mx-auto"
          data-aos="flip-left"
        >
          <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl  font-bold font-rajdhani">
            United States America
          </h1>
        </div>
      </div>

      <div className="flex flex-col md:flex-col lg:flex-row items-center md:items-center py-10 sm:py-16 md:py-24 px-4 sm:px-6 md:px-10 space-y-6 md:space-y-6 lg:space-y-0 lg:space-x-10">
        <img
          src="/uk-business.png"
          alt="Consulting Business"
          className="rounded-xl w-full sm:w-[450px] md:w-[650px] lg:w-[700px] h-auto max-h-[350px] sm:max-h-[400px] md:max-h-[450px] shadow-xl order-1 md:order-none"
          data-aos="fade-down"
        />

        <div className="w-full md:w-[100%] lg:w-[550px] bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 border-b pb-2 mb-4 font-rajdhani">
            Business Entity Types for USA Registration
          </h3>
          <div className="space-y-3 font-inter">
            {[
              "LLC (Limited Liability Company)",
              "Corporation (C Corp & S Corp)",
              "Partnership",
              "Nonprofit Organization",
              "Branch Office",
            ].map((service, index) => (
              <div
                key={index}
                className="flex justify-start items-center p-3 sm:p-4 bg-white cursor-text rounded-lg shadow-sm hover:shadow-md transition"
              >
                <span className="text-sm sm:text-base md:text-lg font-semibold text-gray-800">
                  {service}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 md:px-10 lg:px-20 py-6 sm:py-10">
        <h2
          className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-black font-rajdhani"
          data-aos="fade-right"
        >
          Why Register Your Company in the
          <strong className="text-[#26B350]"> US</strong>
          <strong className="text-[#1982C5]">A?</strong>
        </h2>

        <p className="text-gray-600 mt-3 text-sm sm:text-base md:text-lg font-inter leading-relaxed">
          The United States is one of the world's largest and most dynamic
          economies, offering a prime environment for business growth and
          innovation. Here are some key reasons to consider registering your
          business in the USA:
        </p>

        <ul className="text-gray-600 mt-4 text-sm sm:text-base md:text-lg space-y-3">
          {[
            {
              title: "Large and Diverse Market",
              desc: "Access to a vast consumer base with diverse demographics.",
            },
            {
              title: "Strong Legal Framework",
              desc: "Protection for businesses and intellectual property rights.",
            },
            {
              title: "Access to Capital",
              desc: "Wide range of financing options, including venture capital and government grants.",
            },
          ].map((item, index) => (
            <li key={index} className="flex items-start sm:items-center">
              <span className="text-green-500 mr-2 text-lg sm:text-xl">✔️</span>
              <div className="text-sm sm:text-base md:text-lg">
                <strong className="text-black font-rajdhani">
                  {item.title}:
                </strong>{" "}
                {item.desc}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="xl:flex flex-col md:flex-row bg-white items-start md:px-10 py-20 px-6">
        <div className="w-full md:w-2/3 px-4">
          <div className="xl:relative xl:w-[600px] md:w-[650px] xl:h-[500px] lg:w-[600px] lg:h-[500px] ">
            <img
              src="/abouts.jpg"
              alt="Background"
              className="xl:absolute top-2 xl:w-80  xl:h-80 lg:w-80 lg:h-80 rounded-xl"
              data-aos="fade-up"
            />
            <img
              src="/clients.jpg"
              alt="Overlay"
              className="xl:absolute bottom-32 top-14 xl:left-20  lg:left-20  xl:w-80 xl:h-80 lg:w-80 lg:h-80 rounded-xl border-8 border-white"
              data-aos="zoom-in-up"
            />
            <div className="xl:w-80 lg:w-80 xl:ml-[420px] lg:ml-[420px] mt-10">
              <h2
                className="xl:text-3xl lg:text-3xl text-2xl font-bold font-rajdhani text-gray-900 mb-4 ml-2"
                data-aos="fade-right"
              >
                USA Company Tax Structure:
              </h2>
              <div className="space-y-4">
                {services.map((service, index) => (
                  <div
                    key={index}
                    className="p-4 bg-gray-100 rounded-lg shadow-md"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="bg-white p-3 rounded-full shadow-md">
                        {service.icon}
                      </div>
                      <div>
                        <span className="text-xl font-bold text-gray-900 font-rajdhani">
                          {service.title}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-600 mt-2">{service.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>


        <Servicescontactform />
      </div>

      <div className=" xl:p-8 lg:p-8 p-4 bg-white   -mt-10 md:px-8 xl:px-14 lg:px-14">
        <h2 className="xl:text-4xl lg:text-4xl text-2xl font-bold text-gray-900 mb-4 font-rajdhani">
          How to Register a Business in the
          <strong className="text-[#26B350] "> US</strong>
          <strong className="text-[#1982C5]">A?</strong>
        </h2>
        <p className="text-gray-600 mb-6 font-inter">
          Choose the right business structure, register with the state and
          comply with tax and licensing regulations. Business World will assist
          you throughout the process.
        </p>
        <ul className="list-disc text-gray-600 mb-6 ml-6 text-lg space-y-2">
          <li>
            <strong className="text-black  text-xl font-rajdhani">
              Choose a Business Structure:
            </strong>{" "}
            Decide on a structure like an LLC, Corporation, Partnership or
            Nonprofit. Business World can help you select the best option.
          </li>
          <li>
            <strong className="text-black text-xl font-rajdhani">
              Choose and Reserve a Business Name:
            </strong>{" "}
            Ensure the name is unique and complies with state guidelines.
            Business World can assist with this process.
          </li>
          <li>
            <strong className="text-black text-xl font-rajdhani">
              Register an Address:
            </strong>{" "}
            Secure a physical address for official correspondence. Business
            World will help you find a suitable location.
          </li>
          <li>
            <strong className="text-black text-xl font-rajdhani">
              Register with the State:
            </strong>{" "}
            File the necessary documents with the state’s business registration
            office. Business World will handle the submission.
          </li>
          <li>
            <strong className="text-black text-xl font-rajdhani">
              Obtain an EIN:
            </strong>{" "}
            Apply for an Employer Identification Number (EIN) from the IRS.
            Business World will guide you through the process.
          </li>
        </ul>

        <h3 className="xl:text-4xl lg:text-4xl text-2xl font-bold text-gray-900 mb-4 xl:mt-20  lg:mt-20  mt-4 font-rajdhani">
          Documents Required for Registration:-
        </h3>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-2/3 xl:mt-8 lg:mt-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center space-x-4 mb-4 font-inter"
              >
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-full">
                  <FaCheckCircle className="text-white text-lg" />
                </div>
                <p className="text-gray-900 text-lg font-medium">{benefit}</p>
              </div>
            ))}
          </div>

          <div className="xl:relative lg:relative w-full xl:mt-10 lg:mt-10">
            <img
              src="/abouts.jpg"
              alt="Team Meeting"
              className="rounded-lg shadow-md bottom-5 xl:ml-52 lg:ml-52 w-80 h-72"
              data-aos="fade-up"
            />

            <img
              src="/about-usa1.png"
              alt="Business Discussion"
              className="xl:absolute lg:absolute -top-20 right-0 w-80 mr-16 h-72 rounded-lg border-8 border-white"
              data-aos="zoom-in-up"
            />

            <div
              className="relative -mt-48 ml-48 top-28 flex justify-center items-center w-[100px] h-[100px]"
              data-aos="fade-down"
            >
              <div className="absolute w-[150px] h-[150px] rounded-full bg-black opacity-50"></div>

              <div
                className="absolute w-[150px] h-[150px] flex items-center justify-center rounded-full border border-[#1982C5]"
                style={{ transform: `rotate(${rotation}deg)` }}
              >
                {characters.map((char, index) => {
                  const angle = (index / characters.length) * 360;
                  return (
                    <span
                      key={index}
                      className="absolute text-white  font-bold"
                      style={{
                        transform: `rotate(${angle}deg) translate(${
                          radius / 1.5
                        }px) rotate(-${angle}deg)`,
                        transformOrigin: "center",
                      }}
                    >
                      {char}
                    </span>
                  );
                })}
              </div>

              <div className="absolute text-blue-500 text-4xl animate-pulse">
                &#8599;
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6 p-4 sm:p-6 md:p-10 lg:p-16 mt-32 sm:mt-8 md:mt-12 ">
        <div className="w-full lg:w-1/2 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-6 font-rajdhani">
            <span className="text-[#1C8F42]">F</span>
            <span className="text-[#23A34E]">A</span>
            <span className="text-[#26B351]">Q</span>
          </h2>

          {faqItems.map((faq, index) => (
            <div key={index} className="text-white rounded-lg shadow-md">
              <div
                className="p-4 flex bg-gradient-to-r from-[#1A82C5] to-[#66dc89] justify-between items-center cursor-pointer"
                onClick={() => toggleFAQ(index)}
              >
                <span className="text-lg sm:text-xl font-medium">
                  {faq.question}
                </span>
                {activeIndex === index ? (
                  <FaMinus className="text-gray-900 text-xl" />
                ) : (
                  <FaPlus className="text-white text-xl" />
                )}
              </div>
              {activeIndex === index && (
                <div className="p-4 text-black border-t border-gray-700">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="relative w-full lg:w-1/2 flex justify-center mt-6 lg:mt-20 lg:px-10 xl:px-10">
          <img
            src="/usa-about.png"
            alt="Team Discussion"
            className="rounded-lg "
            data-aos="fade-down-right"
          />
        </div>
      </div>

      <div className="container mx-auto mt-6 sm:mt-10 py-6 sm:py-10 px-4 sm:px-6">
        <h2 className="text-center text-black text-2xl sm:text-3xl lg:text-4xl font-bold font-rajdhani mb-6 sm:mb-8">
          Success Stories from <span className="text-[#26B351]">Our</span>{" "}
          Satisfied Customers
        </h2>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-12 px-4 sm:px-6">
          <div className="relative flex justify-center items-center">
          <div
              className="xl:w-[400px] xl:h-[400px] h-[360px]  w-[360px]  rounded-full flex justify-center items-center shadow-md bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: "url('/uk_10.png')" }}
            >
              <img
                src="/uk_9.png"
                className="h-[400px] px-6 py-4 rounded-b-full relative z-10"
                alt="Foreground Image"
              />
            </div>

            <div className="absolute right-0 sm:right-[-10px] lg:right-[-20px] top-[30%] transform -translate-y-1/2">
              <img
                src="/testimonial1.png"
                className="w-10 sm:w-14 lg:w-20"
                alt="Testimonial"
              />
            </div>
          </div>

          <div className="w-full lg:w-[650px]">
            <Slider {...settings}>
              {Singapores.map((Singapore, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center lg:text-left bg-gradient-to-bl from-[#c4f0ff] to-[#befad0] border border-gray-300 rounded-xl p-3 sm:p-5 lg:p-8 w-full shadow-sm"
                >
                  <div className="mb-2 sm:mb-3">
                    <img
                      src={Singapore.image}
                      alt="Client"
                      className="w-14 sm:w-18 lg:w-24 h-14 sm:h-18 lg:h-24 object-cover rounded-full shadow-md border-2 border-[#26B351]"
                    />
                  </div>

                  <div className="flex justify-center lg:justify-start mb-2">
                    {Array.from({ length: Singapore.rating }).map((_, i) => (
                      <span key={i} className="text-[#FFCC00] text-lg">
                        ★
                      </span>
                    ))}
                  </div>

                  <h3 className="text-lg font-bold text-black font-rajdhani">
                    {Singapore.title}
                  </h3>
                  <p className="text-gray-600 text-sm mt-2 leading-relaxed font-inter">
                    {Singapore.description}
                  </p>

                  <div className="mt-4">
                    <p className="text-md font-bold text-black font-rajdhani">
                      {Singapore.author}
                    </p>
                    <p className="text-xs text-gray-500 font-inter">
                      {Singapore.designation}
                    </p>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </>
  );
};

export default Unitedstatesamerica;

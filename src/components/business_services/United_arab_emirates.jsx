import { FaBullseye } from "react-icons/fa"; // Using React Icons for the bullet icon
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import React, { useEffect, useState, useRef } from "react";
import { HiArrowRight } from "react-icons/hi";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Layout from "@/components/Layout";
import AOS from "aos";
import "aos/dist/aos.css";
import { CheckCircle } from "lucide-react";
import { FaShieldAlt, FaTools, FaChartLine, FaLightbulb } from "react-icons/fa";
import Servicescontactform from "@/components/Servicescontactform";

const United_arab_emirates = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef([]);
  const contentRef = useRef(null);
  const titleRef = useRef(null);

  const handleFaqClick = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    sectionRefs.current = sectionRefs.current.slice(0, 10); // Adjust this based on the number of sections

    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1, // Trigger when 50% of section is visible
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = sectionRefs.current.indexOf(entry.target);
          setActiveIndex(index);
        }
      });
    }, observerOptions);

    sectionRefs.current.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (index) => {
    setActiveIndex(index);
    const section = sectionRefs.current[index];
    const contentElement = contentRef.current;

    // Calculate scroll position relative to the content box
    const scrollPosition = section?.offsetTop - contentElement.offsetTop;

    contentElement.scrollTo({
      top: scrollPosition,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      const contentElement = contentRef.current;
      const titleElement = titleRef.current;

      if (contentElement && titleElement) {
        const { scrollTop, scrollHeight, clientHeight } = contentElement;
        const scrollPercentage = scrollTop / (scrollHeight - clientHeight);

        titleElement.scrollTo({
          top:
            scrollPercentage *
            (titleElement.scrollHeight - titleElement.clientHeight),
          behavior: "smooth",
        });
      }
    };

    const contentElement = contentRef.current;
    if (contentElement) {
      contentElement.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (contentElement) {
        contentElement.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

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
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+1");

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);

    const fullName = e.target.fullName.value;
    const phoneNumber = countryCode + phone;

    const formData = new FormData();
    formData.append("name", fullName);
    formData.append("email", e.target.email.value);
    formData.append("phone", phoneNumber);
    formData.append("message", e.target.message.value);

    try {
      const res = await fetch("", {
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
      });
    } finally {
      setLoading(false);
      e.target.reset();
      setShowModal(true);
    }
  };

  const testimonials = [
    {
      name: "Lance Jarvis",
      image: "/Uk_3.jpg",
      review:
        "Expanding my business to the Uk was a seamless experience with expert guidance. From company registration to tax compliance, everything was handled professionally.",
      color: "bg-green-500",
    },
    {
      name: "Ericka Lynda",
      image: "/Uk_3.jpg",
      review:
        "Setting up my LLC in the Uk was easier than I expected. The team provided step-by-step support, ensuring I met all legal requirements while optimizing my business structure for success.",
      color: "bg-blue-500",
    },
    {
      name: "Neil Wilford",
      image: "/Uk_3.jpg",
      review:
        "Navigating the U.S. market as an international entrepreneur was challenging, but with the right support, I established my company, opened a business bank account and secured my first clients effortlessly.",
      color: "bg-green-500",
    },
  ];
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
      id: "01",
      title: "Cyber Protection",
      description: "Muchas variaciones de los pasajes de Lorem se le agregó",
      icon: <FaShieldAlt className="text-4xl text-white" />,
    },
    {
      id: "02",
      title: "Cloud Integration",
      description: "Muchas variaciones de los pasajes de Lorem se le agregó",
      icon: <FaTools className="text-4xl text-white" />,
    },
    {
      id: "03",
      title: "Data Analytics",
      description: "Muchas variaciones de los pasajes de Lorem se le agregó",
      icon: <FaChartLine className="text-4xl text-white" />,
    },
    {
      id: "04",
      title: "Strategic Plan",
      description: "Muchas variaciones de los pasajes de Lorem se le agregó",
      icon: <FaLightbulb className="text-4xl text-white" />,
    },
  ];

  const steps = [
    {
      id: "01",
      title: "Documentation",
      description: "Focus on your core business, leave the paperwork to us.",
      icon: "📄",
    },
    {
      id: "02",
      title: "Business License",
      description: "Secure your UAE Trade License effortlessly.",
      icon: "📜",
    },
    {
      id: "03",
      title: "Visa Process",
      description: "Enjoy stress-free experience for all your visa needs.",
      icon: "🛂",
    },
    {
      id: "04",
      title: "Bank Account",
      description: "Smooth setup of a corporate bank account.",
      icon: "🏦",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  const faqs = [
    {
      question:
        "What services do you offer for business registration in the UAE?",
      answer:
        "We provide end-to-end business setup services, including company formation, trade license registration, corporate banking assistance, visa processing and ongoing business support.",
    },
    {
      question:
        "How do I start the process of registering my business in the UAE?",
      answer:
        "You can begin by filling out the contact form on our website. Our business setup consultants will reach out to you for a consultation to understand your requirements and guide you through the entire registration process step-by-step.",
    },
    {
      question: "How long does it take to register a company in the UAE?",
      answer:
        "The registration timeline depends on the business structure and jurisdiction. Generally, Mainland companies take 1 to 2 weeks, while Free Zone companies can be registered within 3 to 7 working days.",
    },
    {
      question: "How quickly will my queries be addressed?",
      answer:
        "We aim to respond to all queries within 24 to 48 hours to ensure a smooth and hassle-free business setup experience.",
    },
  ];

  return (
    <>
      <div className="bg-slate-50">
        <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[650px] flex items-center mt-14">
          {/* Background Image with Gradient Overlay */}
          <div
            className="relative w-full h-full bg-cover bg-center"
            data-aos="fade-down"
            style={{
              backgroundImage: `linear-gradient(to right, #84e5b1 , rgba(38, 179, 81, 0.5) 10%, rgba(38, 179, 81, 0.1) 50%, transparent), url('/dubai-1.jpg')`,
            }}
          ></div>
          <div className="absolute top-4 left-2 sm:left-6 text-white text-xs sm:text-sm md:text-md font-inter mt-12 sm:mt-24">
            <a
              href="/"
              className="hover:underline hover:border hover:border-white hover:rounded-md text-white px-2 transition duration-300 font-rajdhani"
            >
              Home
            </a>{" "}
            &gt;
            <a
              href="/united-arab-emirates"
              className="hover:underline text-white font-rajdhani ml-1"
            >
              United Arab Emirates
            </a>
          </div>
          {/* Text Overlay */}
          <div
            className="absolute text-black text-center sm:text-start mx-4 sm:mx-0 sm:ml-16 md:ml-32 lg:ml-48 xl:ml-96 mt-8 sm:mt-20 bg-black bg-opacity-50 p-4 rounded-lg"
            data-aos="flip-left"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl text-white font-bold font-rajdhani">
              United Arab Emirates
            </h1>
          </div>
        </div>
      </div>

      <section className="py-10 sm:py-20 px-5" data-aos="fade-up">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 flex flex-col xl:flex-row lg:flex-row items-center">
          {/* Text Content */}
          <div className="xl:w-1/2 lg:w-1/2  md:text-left">
            <h3 className="text-lg sm:text-xl text-gray-700 font-semibold font-rajdhani">
              Talk to our
            </h3>
            <h2 className="xl:text-3xl lg:text-3xl text-2xl sm:text-4xl font-extrabold text-gray-900 mt-2 font-rajdhani">
              UAE Business Setup Advisors!
            </h2>
            <p className="text-gray-900 mt-4 text-sm sm:text-base font-inter">
              Experts at Business World can assist you with UAE company
              formation. We offer comprehensive and affordable business setup
              services, making it easy for you to establish your company in the
              UAE. Whether you're launching a multinational corporation or a
              startup, Business World is your trusted partner for seamless
              business setup in the UAE. Talk to our experts today!
            </p>
            <ul className="mt-4 space-y-2 text-sm sm:text-base">
              <li className="flex items-center text-gray-800 font-inter">
                ✅ Get your UAE company registered with a trade license
              </li>
              <li className="flex items-center text-gray-800 font-inter">
                ✅ Business setup package includes investor visa for smooth
                operations
              </li>
            </ul>

            {/* Button */}
            <button
              onClick={() => (window.location.href = "/contact")}
              className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium flex items-center justify-center md:justify-start hover:bg-blue-700 font-rajdhani animate__animated animate__zoomIn animate__infinite"
              style={{ animationDuration: "5s" }}
            >
              Book A Free Consultation →
            </button>
          </div>

          {/* Image Container */}
          <div className="relative flex justify-center items-center mt-10 md:mt-4 md:ml-10 lg:ml-20">
            <div className="relative">
              {/* Top Image */}
              <div className="relative  xl:w-96 lg:w-96 xl:h-72 lg:h-72 overflow-hidden">
                <img
                  src="/about (2).png" // Replace with actual image path
                  alt="Business Meeting"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Bottom Image */}
              <div className="absolute -bottom-8 left-20  sm:left-40  sm:w-64 sm:h-60 md:w-72 md:h-60 overflow-hidden animate__animated animate__pulse ">
                <img
                  src="/about2.png" // Replace with actual image path
                  alt="Business Call"
                  className="w-full h-full border-4 sm:border-8 border-white object-cover "
                />
              </div>
            </div>

            {/* Decorative Dots */}
            <div className="absolute -top-5 right-5 flex space-x-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="text-white py-12 xl:px-10 lg:px-10 px-5"
        data-aos="fade-down"
      >
        <div className="container mx-auto xl:text-center lg:text-center">
          <h2 className="text-xl font-semibold text-black mb-2">
            Steps To Start A
          </h2>
          <h1 className="text-4xl font-extrabold text-black font-rajdhani">
            Company Registration In{" "}
            <span className="text-[#26B252]">Dubai</span>
          </h1>
          <p className="text-gray-900 justify-between mt-4 font-inter">
            Dubai is a prime location for company formation due to its
            business-friendly environment, tax benefits and access to global
            markets. With over 30 Free Trade Zones, Dubai offers a seamless
            registration process for both startups and multinational
            corporations. Follow these key steps to successfully register your
            company in Dubai.
          </p>
          <div className="grid grid-cols-1 xl:grid-cols-4 md:grid-cols-2 gap-8 mt-20 px-5">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex flex-col items-center p-6 text-black rounded-lg shadow-lg"
                data-aos="fade-up"
                data-aos-delay={index * 100}
                data-aos-duration="800"
              >
                <div className="relative mb-4">
                  <span className="text-5xl">{step.icon}</span>
                  <span className="absolute -top-2 -right-3 bg-green-500 text-white text-xs font-bold px-2 py-1 h-7 rounded-full">
                    {step.id}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2 font-rajdhani">
                  {step.title}
                </h3>
                <p className="text-black text-center font-inter">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div
        className="py-10 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20"
        data-aos="fade-down"
      >
        <div className="max-w-5xl mx-auto text-center font-rajdhani">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">
            How to Register a Business in Dubai?
          </h2>
        </div>

        <div className="relative flex flex-col md:flex-row   sm:flex-row justify-center   items-center sm:items-start max-w-5xl mx-auto mt-16 space-y-10 sm:space-y-0 sm:space-x-6 md:space-x-8  lg:space-x-14">
          {/* Step 1 */}
          <div className="text-center w-full sm:w-1/4 relative">
            <div className="w-14 sm:w-16 h-14 sm:h-16 mx-auto flex items-center justify-center border-2 border-gray-300 rounded-full text-gray-600 hover:text-white hover:bg-[#1982C5] text-xl sm:text-2xl font-semibold cursor-pointer">
              01
            </div>
            <h3 className="mt-4 text-base sm:text-lg font-semibold text-gray-900">
              Choose Your Business Activity
            </h3>
            <p className="text-gray-600 text-xs sm:text-sm">
              Select a suitable business activity as per UAE laws and market
              demand.
            </p>

            <svg
              className="absolute hidden xl:block left-[20%] top-6 w-96 h-10"
              viewBox="0 0 120 40"
              fill="none"
            >
              <defs>
                <marker
                  id="arrow"
                  markerWidth="6"
                  markerHeight="6"
                  refX="5"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0,0 L6,3 L0,6" fill="gray" />
                </marker>
              </defs>
              <path
                d="M0,20 Q25,40 50,20 T120,10"
                stroke="black"
                strokeWidth="2"
                strokeDasharray="5,5"
                fill="transparent"
                markerEnd="url(#arrow)"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="20"
                  to="0"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </path>
            </svg>
          </div>

          {/* Step 2 */}
          <div className="text-center w-full sm:w-1/4 relative">
            <div className="w-14 sm:w-16 h-14 sm:h-16 mx-auto flex items-center justify-center border-2 border-gray-300 rounded-full text-gray-600 hover:bg-[#1982C5] hover:text-white text-xl sm:text-2xl font-semibold cursor-pointer">
              02
            </div>
            <h3 className="mt-4 text-base sm:text-lg font-semibold text-gray-900">
              Select a Legal Structure
            </h3>
            <p className="text-gray-600 text-xs sm:text-sm">
              Choose a business structure: Ltd, PLC or LLP with implications.
            </p>
          </div>

          <svg
            className="absolute hidden xl:block left-[27%] top-6 w-96 h-10"
            viewBox="0 0 120 40"
            fill="none"
          >
            <defs>
              <marker
                id="arrow"
                markerWidth="6"
                markerHeight="6"
                refX="5"
                refY="3"
                orient="auto"
              >
                <path d="M0,0 L6,3 L0,6" fill="gray" />
              </marker>
            </defs>
            <path
              d="M0,20 Q25,40 50,20 T120,10"
              stroke="black"
              strokeWidth="2"
              strokeDasharray="5,5"
              fill="transparent"
              markerEnd="url(#arrow)"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="20"
                to="0"
                dur="2s"
                repeatCount="indefinite"
              />
            </path>
          </svg>

          {/* Step 3 */}
          <div className="text-center w-full sm:w-1/4 relative">
            <div className="w-14 sm:w-16 h-14 sm:h-16 mx-auto flex items-center justify-center border-2 border-gray-300 rounded-full text-gray-600 hover:bg-[#1982C5] hover:text-white text-xl sm:text-2xl font-semibold cursor-pointer">
              03
            </div>
            <h3 className="mt-4 text-base sm:text-lg font-semibold text-gray-900">
              Prepare the Necessary Documents
            </h3>
            <p className="text-gray-600 text-xs sm:text-sm">
              Prepare documents: Memorandum, Articles, directors, shareholders,
              and office proof.
            </p>
          </div>

          <svg
            className="absolute hidden lg:block left-[60%] top-6 w-40 lg:w-1/4 h-8 lg:h-10"
            viewBox="0 0 100 40"
            fill="none"
          >
            <path
              d="M0,20 Q25,40 50, 20 T110, 10"
              stroke="black"
              strokeWidth="2"
              strokeDasharray="5,5"
              fill="transparent"
              markerEnd="url(#arrow)"
            />
            <animate
              attributeName="stroke-dashoffset"
              from="20"
              to="0"
              dur="2s"
              repeatCount="indefinite"
            />
          </svg>

          {/* Step 4 */}
          <div className="text-center w-full sm:w-1/4 relative">
            <div className="w-14 sm:w-16 h-14 sm:h-16 mx-auto flex items-center justify-center border-2 border-gray-300 rounded-full hover:bg-[#1982C5] text-gray-600 hover:text-white text-xl sm:text-2xl font-semibold cursor-pointer">
              04
            </div>
            <h3 className="mt-4 text-base sm:text-lg font-semibold text-gray-900">
              Register Your Company
            </h3>
            <p className="text-gray-600 text-xs sm:text-sm">
              Submit application to Companies House; processing takes hours or
              days.
            </p>
          </div>
        </div>
      </div>
      <div className="px-4 py-10 xl:px-10 lg:px-10 xl:py-20 lg:py-20">
        <div className="justify-between space-y-4 xl:flex lg:flex">
          <div data-aos="fade-up" className="relative ">
            <img
              src="/goldenvisa.png"
              className="xl:h-[400px] xl:w-[500px] lg:h-[430px] lg:w-full object-cover rounded-lg"
            />

            <div className=" flex justify-between items-center  xl:absolute bottom-0 xl:left-0 lg:left-1/2 transform  xl:translate-x-1/2 lg:translate-x-1/2 xl:translate-y-1/3 lg:translate-y-1/3 bg-black bg-opacity-60 p-4 rounded-xl  transition  xl:px-10  lg:px-10  h-44 mt-4 xl:mt-0 lg:mt-0 xl:w-96 lg:w-96">
              <div className="flex flex-col text-start">
                {/* <img
                  src="/&#128185;"
                  alt="asset management"
                  className="w-10 h-10 mb-2 animate__animated animate__heartBeat animate__infinite"
                  style={{ animationDuration: "10s" }}
                /> */}
                <a className="text-4xl">&#128185;</a>
                <h3 className="text-lg font-semibold text-white">Investors</h3>
              </div>

              <div className="flex flex-col text-start">
                {/* <img
                  src="/asset-allocation.png"
                  alt="Compliance Support Icon"
                  className="w-12 h-12 mb-2 animate__animated animate__heartBeat animate__infinite"
                  style={{ animationDuration: "20s" }}
                /> */}
                <a className="text-4xl"> &#128188;</a>
                <h3 className="text-xl w-full font-semibold text-white">
                  Skilled Professionals
                </h3>
              </div>
            </div>
          </div>
          <div className="space-y-6 xl:flex xl:flex-col xl:w-1/2 lg:w-1/2">
            <h1
              data-aos="fade-up"
              className="text-2xl font-bold xl:text-4xl lg:text-3xl font-inter"
            >
              Secure Your UAE Golden Visa with RBK Business World
            </h1>
            <p data-aos="fade-up" className="mt-4 text-gray-600 font-inter">
              At RBK Business World, we help professionals and investors obtain
              the UAE Golden Visa, offering long-term residency to:
            </p>

            <div className="xl:grid grid-cols-2 gap-y-3 space-y-3 xl:space-y-0  lg:space-y-0 text-[16px] font-semibold font-inter text-[#26B351]">
              {[
                "✔ Executives",
                "✔ Managers",
                "✔ Investors",
                "✔ Highly Skilled Professionals",
                "✔ Scientists & Researchers",
                "✔ Top-Tier Students",
                "✔ Creative Talents",
              ].map((text, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <span className="bg-[#3601CF] text-white  rounded-full"></span>
                  <p>{text}</p>
                </div>
              ))}

              {/* <button
                onClick={() => (window.location.href = "/contact")}
                className="   font-inter text-base font-semibold  text-white   bg-gradient-to-r from-[#4747ffef] to-blue-500 hover:text-black  rounded-lg px-4 py-1.5 w-32 mt-4"
              >
                Contact Us
              </button> */}
            </div>
          </div>
        </div>{" "}
      </div>
      <div className="flex flex-col lg:flex-row min-h-screen px-4 sm:px-6 md:px-8 lg:px-10 py-8 md:py-14">
        {/* Sidebar for Large Screens */}
        <div
          ref={titleRef}
          className="hidden lg:block sticky top-20 h-screen overflow-y-auto w-1/4 pr-6"
        >
          <ul className="space-y-2">
            {[
              "Choose a Business Structure",
              "Select a Business Activity",
              "Reserve a Trade Name",
              "Register Your Business",
              "Obtain Licenses and Permits",
              "Open a Business Bank Account",
              "Register for Taxes",
            ].map((item, index) => (
              <li
                key={index}
                onClick={() => scrollToSection(index)}
                className={`cursor-pointer p-2 ${
                  activeIndex === index
                    ? "bg-[#40a9ef] text-white"
                    : "bg-white text-[#1A81C5]"
                } rounded-md border border-black font-arimo font-semibold`}
              >
                Step {index + 1}: {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Content Section */}
        <div
          ref={contentRef}
          className="w-full lg:w-3/4 h-screen overflow-y-auto px-4 sm:px-6 md:px-10"
        >
          <>
            {/* Step 1 */}
            <div ref={(el) => (sectionRefs.current[0] = el)} className="mb-8">
              <div className="bg-white p-5 sm:p-6 md:p-8 rounded-lg shadow-md">
                <div className="flex flex-col sm:flex-row items-center space-y-6 sm:space-y-0 sm:space-x-6">
                  <div className="flex flex-col text-center sm:text-left">
                    <h2 className="text-2xl  md:text-3xl font-bold mb-4 font-rajdhani">
                      Choose a Business Structure
                    </h2>
                    <a
                      href="/contact"
                      className="bg-gradient-to-r from-[#5ab1ea] to-[#26B351] hover:text-black border hover:border-black hover:bg-gradient-to-r hover:from-[#fafbfc] hover:to-[#ffffff] py-1.5 px-5 xl:w-44 text-lg sm:text-xl font-semibold font-inter text-white rounded-xl mt-2"
                    >
                      Contact Us
                    </a>
                  </div>
                  <img
                    src="/UAE_business.jpg"
                    className="xl:h-56 lg:h-40 md:h-40  xl:w-auto lg:w-auto  rounded-lg"
                  />
                </div>
                <p className="text-gray-700 mt-4 font-inter text-sm sm:text-base">
                  The first step in registering a company in the UAE is choosing
                  a business structure. Common structures include Mainland LLC,
                  Free Zone Company and Offshore Company. Each structure has
                  unique ownership rights, legal obligations and tax benefits.{" "}
                  <span className="text-green-600 font-bold">
                    Business World
                  </span>{" "}
                  will help you determine the best structure for your business.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div ref={(el) => (sectionRefs.current[1] = el)} className="mb-8">
              <div className="bg-white p-5 sm:p-6 md:p-8 rounded-lg shadow-md">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 font-rajdhani">
                  Select a Business Activity
                </h2>
                <p className="text-gray-700 mt-2 font-inter text-sm sm:text-base">
                  In the UAE, businesses must define their activity before
                  registration. Some activities require special approvals from
                  authorities like DED (Department of Economic Development) or
                  Free Zone Authorities. Business World helps you choose the
                  correct classification for your company.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div ref={(el) => (sectionRefs.current[2] = el)} className="mb-8">
              <div className="bg-white p-5 sm:p-6 md:p-8 rounded-lg shadow-md">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 font-rajdhani">
                  Reserve a Trade Name
                </h2>
                <p className="text-gray-700 mt-2 font-inter text-sm sm:text-base">
                  Your trade name must comply with UAE naming regulations and
                  must not duplicate an existing business. Business World will
                  assist in trade name registration with the DED or relevant
                  Free Zone Authority.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div ref={(el) => (sectionRefs.current[3] = el)} className="mb-8">
              <div className="bg-white p-5 sm:p-6 md:p-8 rounded-lg shadow-md">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 font-rajdhani">
                  Register Your Business
                </h2>
                <p className="text-gray-700 mt-2 font-inter text-sm sm:text-base">
                  To legally operate in the UAE, you must register your company
                  with the DED (for Mainland) or Free Zone Authority (for Free
                  Zone businesses). Business World handles the entire
                  registration process, ensuring compliance with UAE laws.
                </p>
              </div>
            </div>

            {/* Step 7 */}
            <div ref={(el) => (sectionRefs.current[6] = el)} className="mb-8">
              <div className="bg-white p-5 sm:p-6 md:p-8 rounded-lg shadow-md">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 font-rajdhani">
                  Register for Taxes
                </h2>
                <p className="text-gray-700 mt-2 font-inter text-sm sm:text-base">
                  As of June 2023, corporate tax in the UAE applies to
                  businesses earning over 375,000 AED. You must register for VAT
                  (if applicable) with the Federal Tax Authority (FTA). Business
                  World will help you manage tax registration.
                </p>
              </div>
            </div>
          </>
        </div>
      </div>

      <div className="xl:flex lg:flex justify-between space-y-10 xl:space-y-0 lg:space-y-0 px-4 xl:px-20 xl:py-20 lg:px-20 lg:py-20">
        {/* Left Section */}
        <div className=" font-rajdhani mt-20">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4">
            Contact Our Experienced Advisors Today!
          </h2>
          <p className="text-gray-600 mb-6 text-sm sm:text-base">
            Give us a call or chat over WhatsApp with our Dubai-based business
            consultants.
          </p>
          <h3 className="text-lg sm:text-xl font-bold mb-4 font-rajdhani">
            Instant Support
          </h3>
          <div
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4"
            data-aos="fade-down"
          >
            <button
              className="bg-green-500 text-white px-4 sm:px-6 py-3 rounded-lg flex items-center justify-center hover:bg-green-600 font-rajdhani text-sm sm:text-lg font-bold w-full sm:w-auto"
              onClick={() =>
                (window.location.href =
                  "https://api.whatsapp.com/send/?phone=%2B919823123103&text=+Hi+there+%0A++++&type=phone_number&app_absent=0")
              }
            >
              💬 Chat on WhatsApp
            </button>

            <button
              className="bg-blue-700 text-white px-4 sm:px-6 py-3 rounded-lg flex items-center justify-center hover:bg-blue-800 font-rajdhani font-bold text-sm sm:text-lg w-full sm:w-auto"
              onClick={() => (window.location.href = "tel:+1918793947909")}
            >
              📞 Request a Callback
            </button>
          </div>
        </div>

        {/* Right Section - Contact Form (Moves Below in Tablets) */}
        <div className="">
          <Servicescontactform />
        </div>
      </div>

      <div className="container mt-12 py-10 px-4 sm:px-6 md:px-10">
        <h2 className="text-center text-black text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-rajdhani mb-8">
          Success Stories from <span className="text-[#26B351]">Our</span>{" "}
          Satisfied Customers
        </h2>

        {/* Outer Box for Full Testimonial Section */}
        <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between py-8 px-2 sm:px-6 md:px-10 lg:px-14 space-y-8 lg:space-y-0">
          {/* Left-Side Circular Image */}
          <div className="relative   flex justify-center items-center lg:mr-12">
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

            {/* Floating Image on Right */}
            <div className="absolute right-0 top-[40%] transform -translate-y-1/2 hidden sm:block">
              <img
                src="/testimonial1.png"
                className="w-14 sm:w-16 md:w-12 h-auto"
                alt="Testimonial"
              />
            </div>
          </div>

          {/* Right-Side Testimonials (Inside Box) */}
          <div className="w-full lg:w-[650px]">
            <Slider {...settings}>
              {Singapores.map((Singapore, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center lg:text-left bg-gradient-to-bl from-[#c4f0ff] to-[#befad0] border border-gray-300 rounded-xl p-4 sm:p-6 md:p-8 w-full shadow-sm"
                >
                  {/* Client Image */}
                  <div className="mb-4">
                    <img
                      src={Singapore.image}
                      alt="Client"
                      className="w-16 sm:w-20 md:w-24 h-16 sm:h-20 md:h-24 object-cover rounded-full shadow-md border-2 border-[#26B351]"
                    />
                  </div>

                  {/* Star Ratings */}
                  <div className="flex justify-center lg:justify-start mb-2">
                    {Array.from({ length: Singapore.rating }).map((_, i) => (
                      <span
                        key={i}
                        className="text-[#FFCC00] text-sm sm:text-lg"
                      >
                        ★
                      </span>
                    ))}
                  </div>

                  {/* Testimonial Content */}
                  <h3 className="text-md sm:text-lg font-bold text-black font-rajdhani">
                    {Singapore.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm mt-2 leading-relaxed font-inter">
                    {Singapore.description}
                  </p>

                  {/* Client Name & Designation */}
                  <div className="mt-4">
                    <p className="text-sm sm:text-md font-bold text-black font-rajdhani">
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

      <section className="xl:py-20 lg:py-20 py-6 px-4 sm:px-10 lg:px-20">
        <div className=" max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Section - Images (Appear on top for tablets) */}
          <div className="relative " data-aos="fade-down-right">
            {/* Main Image */}
            <img
              src="/banner2.png"
              alt="Support Agent"
              className="xl:w-[300px] lg:w-[300px] sm:w-80  xl:h-[400px] lg:h-[400px] sm:h-96 rounded-lg shadow-lg"
            />

            {/* Overlay Image */}
            <img
              src="/faq (1).png"
              alt="Business Meeting"
              className="xl:absolute bottom-0 xl:left-10 lg:left-10 transform  xl:translate-x-1/2 lg:translate-x-1/2 xl:translate-y-20 lg:translate-y-20   bg-opacity-90   transition  xl:w-[250px] lg:w-[250px] mt-4 xl:mt-0 lg:mt-0"
            />
          </div>

          {/* Right Section - FAQ (Moves Below in Tablets) */}
          <div className="order-2 md:mt-10 xl:mt-0 lg:mt-0 md:order-none">
            <h3 className="uppercase text-base sm:text-lg font-semibold text-gray-600 mb-2 font-inter">
              Some FAQ
            </h3>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-6 font-rajdhani">
              FAQs with Precision, Passion and Pride
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-lg shadow-lg">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex justify-between items-center p-4 text-left font-semibold text-gray-800 font-rajdhani"
                  >
                    {faq.question}
                    <span
                      className={`text-xl ${
                        openIndex === index ? "text-red-600" : "text-red-500"
                      }`}
                    >
                      {openIndex === index ? "➖" : "➕"}
                    </span>
                  </button>
                  {openIndex === index && (
                    <p className="p-4 text-gray-600 border-t font-inter">
                      {faq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="px-4 sm:px-6 md:px-10 py-10">
        <div className="bg-gradient-to-bl from-[#26B351] to-[#1983C6] py-8 sm:py-10 text-center rounded-2xl space-y-4">
          <p className="text-white text-lg sm:text-xl md:text-2xl font-semibold font-rajdhani px-4 sm:px-10">
            Let Business World Simplify the Process of Registering Companies,
            <br className="hidden sm:block" /> Obtaining Licenses & Expanding
            Globally
          </p>
          <div className="py-4" data-aos="flip-up">
            <a
              href="/contact"
              className="bg-white py-2 px-4 sm:py-3 sm:px-6 rounded-full text-base sm:text-lg text-[#0C0B36] font-semibold font-inter hover:text-white hover:bg-[#1983C6] hover:ring-1 ring-white transition-all"
            >
              Business Inquiry
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default United_arab_emirates;

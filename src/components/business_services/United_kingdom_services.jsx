import { FaBullseye } from "react-icons/fa";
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
import { FaShieldAlt, FaTools, FaChartLine, FaLightbulb } from "react-icons/fa";
import Servicescontactform from "@/components/Servicescontactform";

const United_kingdom_services = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef([]);
  const contentRef = useRef(null);
  const titleRef = useRef(null);

  const handleFaqClick = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    sectionRefs.current = sectionRefs.current.slice(0, 10);

    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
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
            description: "Secure your UK Trade License effortlessly.",
            icon: "📜",
        },
        {
            id: "03",
            title: "Tax Solutions",
            description: "Expert tax services to ensure compliance and maximize savings.",
            icon: "💰",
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
        "What services do you offer for business registration in the UK?",
      answer:
        "We offer comprehensive services including company formation, banking setup and ongoing business support.",
    },
    {
      question:
        "How should I start the procedure of registering my business in the UK?",
      answer:
        "You can start by utilizing the contact form available on our website. We will schedule a consultation with our business formation experts to understand your needs and guide you through the entire process step-by-step.",
    },
    {
      question: "How long does it take to register a company in the UK?",
      answer:
        "The time required for registration depends on the type of company and jurisdiction. Generally, it takes between 1 to 3 weeks.",
    },
    {
      question: "How long will it take to resolve my query?",
      answer: "We aim to resolve all queries within 24 to 48 hours.",
    },
  ];

  return (
    <>
      <div className="bg-slate-50">
        <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[650px] flex items-center mt-10 sm:mt-14">
          <div
            className="relative w-full h-full bg-cover bg-center"
            data-aos="fade-down"
            style={{
              backgroundImage: `linear-gradient(to right, #84e5b1 , rgba(38, 179, 81, 0.5) 10%, rgba(38, 179, 81, 0.1) 50%, transparent), url('/united-kingdom-services.jpg')`,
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
              href="/united_kingdom_services"
              className="hover:underline text-white font-rajdhani ml-1"
            >
              United Kingdom
            </a>
          </div>
          <div
            className="absolute text-white text-center sm:text-left xl:ml-96 md:ml-64 bg-black bg-opacity-50 p-2 sm:p-4 rounded-lg w-[90%] sm:w-auto mx-2 sm:mx-auto"
            data-aos="flip-left"
          >
            <h1 className="text-2xl sm:text-4xl md:text-4xl  lg:text-6xl font-bold font-rajdhani text-white">
              United Kingdom
            </h1>
          </div>
        </div>
      </div>

      <section className="py-10 px-4 sm:px-6 md:px-12">
        <div className="container mx-auto flex flex-col md:flex-col-reverse lg:flex-row items-center">
          <div className="md:w-full lg:w-1/2 text-left order-1 md:order-none">
            <h3 className="text-xl text-gray-700 font-semibold font-rajdhani">
              Talk to our
            </h3>
            <h2 className="text-4xl font-extrabold text-gray-900 mt-2 font-rajdhani">
              UK Business Setup Advisors!
            </h2>
            <p className="text-gray-900 mt-4 font-inter text-base">
              Experts at Business World can assist you with UK company setup. We
              offer comprehensive and affordable business setup services for
              seamless company formation in the UK. Be it a multinational
              company or an SME, Business World is your one-stop solution for
              all your business setup services in the UK. Talk to our business
              setup experts today!
            </p>
            
                        <button
                            onClick={() => (window.location.href = "/contact")}
                            className="mt-6 bg-blue-600 hover:bg-[#36B95E] text-white px-6 py-3 rounded-lg font-medium flex items-center font-rajdhani text-base"
                            data-aos="fade-right"
                        >
                            Book A Free Consultation →
                        </button>
                    </div>

          <div className="md:w-full lg:w-1/2 flex justify-center mt-10 md:mt-6 lg:mt-0">
            <img
              src="/about-here-1.webp"
              alt="Business Meeting"
              className="h-60 sm:h-72 md:h-96 w-full sm:w-[400px] object-cover"
              data-aos="fade-down-left"
            />
          </div>
        </div>
      </section>

      <section
        className="text-white py-12 px-4 sm:px-6 md:px-10"
        data-aos="fade-down"
      >
        <div className="container mx-auto text-center">
          <h2 className="text-xl font-semibold text-black mb-2">
            Steps To Start A
          </h2>
          <h1 className="text-4xl font-extrabold text-black font-rajdhani">
            Business Setup In <span className="text-[#26B252]">UK</span>
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-12 md:mt-20 px-2 sm:px-5">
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
                  <span
                    className="absolute -top-5 -right-3 bg-green-500 hover:bg-blue-500 text-white text-xs font-bold px-2 py-1 h-7 rounded-full"
                    data-aos="fade-down"
                  >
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
            How to Register a Business in{" "}
            <span className="text-[#1A82C3]">UK?</span>
          </h2>
        </div>

        <div className="relative flex flex-col sm:flex-row justify-center items-center sm:items-start max-w-5xl mx-auto mt-16 space-y-10 sm:space-y-0 sm:space-x-6 md:space-x-8 lg:space-x-14">
          <div className="text-center w-full sm:w-1/4 relative">
            <div className="w-14 sm:w-16 h-14 sm:h-16 mx-auto flex items-center justify-center border-2 border-gray-300 rounded-full text-gray-600 hover:text-white hover:bg-[#1982C5] text-xl sm:text-2xl font-semibold cursor-pointer">
              01
            </div>
            <h3 className="mt-4 text-base sm:text-lg font-semibold text-gray-900">
              Decide on a Business Name and Reserve It
            </h3>
            <p className="text-gray-600 text-xs sm:text-sm">
              Choose a unique, appropriate business name for UK company
              registration.
            </p>

            <svg
              className="absolute hidden xl:block left-[20%] top-6 w-96 h-10"
              viewBox="0 0 100 40"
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
                d="M0 ,20 Q25,40 50, 20 T120,10"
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
          </div>

          <div className="text-center w-full sm:w-1/4 relative">
            <div className="w-14 sm:w-16 h-14 sm:h-16 mx-auto flex items-center justify-center border-2 border-gray-300 rounded-full text-gray-600 hover:bg-[#1982C5] hover:text-white text-xl sm:text-2xl font-semibold cursor-pointer">
              02
            </div>
            <h3 className="mt-4 text-base sm:text-lg font-semibold text-gray-900">
              Choose a Business Structure
            </h3>
            <p className="text-gray-600 text-xs sm:text-sm">
              Choose a business structure: Ltd, PLCor LLP with implications.
            </p>
          </div>

          <svg
            className="absolute hidden md:hidden lg:block left-[30%] top-6 w-40 sm:w-1/4 h-8 sm:h-10"
            viewBox="0 0 100 40"
            fill="none"
          >
            <path
              d="M0,20 Q25,40 50,20 T110,10"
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
            className="absolute hidden md:hidden lg:block left-[60%] top-6 w-40 sm:w-1/4 h-8 sm:h-10"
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

            <div className="flex xl:min-h-screen lg:min-h-screen px-10 py-14 ">
                <div
                    ref={titleRef}
                    className="hidden lg:block   sticky top-20 h-screen overflow-y-auto"
                >
                    <ul className="space-y-2">
                        <li
                            onClick={() => scrollToSection(0)}
                            className={`cursor-pointer p-2 ${activeIndex === 0
                                ? "bg-[#40a9ef] text-white"
                                : "bg-white  text-[#1A81C5]"
                                } rounded-md border border-black font-arimo font-semibold`}
                        >
                            Step 1: Choose a Business Structure
                        </li>
                        <li
                            onClick={() => scrollToSection(1)}
                            className={`cursor-pointer p-2 ${activeIndex === 1
                                ? "bg-[#40a9ef] text-white"
                                : "bg-white  text-[#1A81C5]"
                                } rounded-md border border-black font-arimo font-semibold`}
                        >
                            Step 2: Choose a Business Name
                        </li>
                        <li
                            onClick={() => scrollToSection(2)}
                            className={`cursor-pointer p-2 ${activeIndex === 2
                                ? "bg-[#40a9ef] text-white"
                                : "bg-white  text-[#1A81C5]"
                                }  rounded-md border border-black font-arimo font-semibold`}
                        >
                            Step 3: Register an Address
                        </li>
                        <li
                            onClick={() => scrollToSection(3)}
                            className={`cursor-pointer p-2 ${activeIndex === 3
                                ? "bg-[#40a9ef] text-white"
                                : "bg-white  text-[#1A81C5]"
                                }  rounded-md border border-black font-arimo font-semibold`}
                        >
                            Step 4: Register with ACRA
                        </li>
                        <li
                            onClick={() => scrollToSection(4)}
                            className={`cursor-pointer p-2 ${activeIndex === 4
                                ? "bg-[#40a9ef] text-white"
                                : "bg-white  text-[#1A81C5]"
                                } rounded-md border border-black font-arimo font-semibold`}
                        >
                            Step 5: Obtain Licenses and Permits
                        </li>
                        <li
                            onClick={() => scrollToSection(5)}
                            className={`cursor-pointer p-2 ${activeIndex === 5
                                ? "bg-[#40a9ef] text-white"
                                : "bg-white  text-[#1A81C5]"
                                }  rounded-md border border-black font-arimo font-semibold`}
                        >
                            Step 6: Open a Corporate Bank Account
                        </li>
                        <li
                            onClick={() => scrollToSection(6)}
                            className={`cursor-pointer p-2 ${activeIndex === 6
                                ? "bg-[#40a9ef] text-white"
                                : "bg-white  text-[#1A81C5]"
                                }  rounded-md border border-black font-arimo font-semibold`}
                        >
                            Step 7: Register for Taxes
                        </li>
                        <li
                            onClick={() => scrollToSection(7)}
                            className={`cursor-pointer p-2 ${activeIndex === 7
                                ? "bg-[#40a9ef] text-white"
                                : "bg-white  text-[#1A81C5]"
                                }  rounded-md border border-black font-arimo font-semibold`}
                        >
                            Types of Business Entities
                        </li>
                    </ul>
                </div>
                <div
                    ref={contentRef}
                    className="  xl:w-3/4 h-screen overflow-y-auto xl:px-10 lg:px-10"
                >
                    <>
                        <div ref={(el) => (sectionRefs.current[0] = el)} className="mb-8">
                            <div className="bg-white ">
                                <div className="xl:flex lg:flex xl:space-x-9 lg:space-x-9 py-10">
                                    <div className="flex flex-col">
                                        <h2 className="xl:text-3xl lg:text-3xl text-2xl font-bold mb-4 font-rajdhani">
                                            Choose a Business Structure
                                        </h2>
                                        <a href="/contact" className="bg-gradient-to-r from-[#5ab1ea] to-[#26B351] hover:text-black border hover:border-black hover:bg-gradient-to-r hover:from-[#fafbfc] hover:to-[#ffffff] py-1.5  px-5 w-44 text-2xl font-semibold font-inter text-white rounded-xl mt-2">
                                            Contact Us
                                        </a>
                                    </div>
                                    <img src="/usa-services-1.jpg" className="xl:h-60 xl:w-96 lg:h-60 lg:w-96  mt-4 xl:mt-0 lg:mt-0" />
                                </div>
                                <p className="text-gray-700 mt-2 font-inter">
                                    The first step in registering a company in the UK is to decide on the type of business structure you want to establish. Common structures include Private Limited Company (Ltd), Public Limited Company (PLC) and Limited Liability Partnership (LLP). Each structure has its own legal and tax implications.
                                    <span className="text-green-600 font-bold"> Business World</span> will help you determine the best structure for your business based on your needs and goals.
                                </p>
                            </div>
                        </div>

            <div ref={(el) => (sectionRefs.current[1] = el)} className="mb-8">
              <div className="">
                <hr className="border-2 border-t border-[#2BB361] my-6" />
                <h2 className="xl:text-3xl lg:text-3xl text-2xl font-bold mb-4  font-rajdhani ">
                  Choose a Business Name and Register It
                </h2>
                <p className="text-gray-700 mt-2 font-inter">
                  Starting a business is an exciting journey and one of the
                  first and most important steps is choosing the right name. A
                  business name is not just a label—it represents your brand,
                  defines your identity and sets the tone for your company's
                  reputation in the marketplace. Selecting a unique and legally
                  compliant name is crucial for long-term success.<br></br>
                  At Business World, we understand that choosing the perfect
                  name can be overwhelming. With numerous legal requirements,
                  branding considerations and domain availability factors, it is
                  essential to make a well-informed decision. Our experts
                  specialize in helping entrepreneurs and business owners choose
                  and register names that comply with the Companies House
                  regulations and align with their business goals.<br></br>
                  This guide will walk you through the process of choosing a
                  business name, legal requirements and how Business World can
                  assist you in successfully registering your company.{" "}
                </p>
              </div>
            </div>

            <div ref={(el) => (sectionRefs.current[2] = el)} className="mb-8">
              <div className="">
                <hr className="border-2 border-t border-[#2BB361] my-6" />
                <h2 className="xl:text-3xl lg:text-3xl text-2xl font-bold mb-4  font-rajdhani ">
                  Register an Address
                </h2>
                <p className="text-gray-700 mt-2 font-inter">
                  You will need a registered office address in the UK to
                  register your business. This address will be used for official
                  correspondence and must be a physical location (not a P.O.
                  Box). Business World will help you find and register a
                  suitable business address that meets the UK's requirements.
                </p>
              </div>
            </div>

            <div ref={(el) => (sectionRefs.current[3] = el)} className="mb-8">
              <div className="">
                <hr className="border-2 border-t border-[#2BB361] my-6" />
                <h2 className="xl:text-3xl lg:text-3xl text-2xl font-bold mb-4  font-rajdhani ">
                  Register with Companies House
                </h2>
                <p className="text-gray-700 mt-2 font-inter">
                  You will need to register your business with Companies House,
                  the official registrar of companies in the UK. This typically
                  involves submitting incorporation documents such as the
                  Memorandum and Articles of Association and details of
                  directors and shareholders. Business World will handle the
                  submission of your registration documents and ensure
                  compliance with the UK's regulations.
                </p>
              </div>
            </div>

            <div ref={(el) => (sectionRefs.current[4] = el)} className="mb-8">
              <div className="">
                <hr className="border-2 border-t border-[#2BB361] my-6" />
                <h2 className="xl:text-3xl lg:text-3xl text-2xl font-bold mb-4  font-rajdhani ">
                  Obtain Necessary Licenses and Permits
                </h2>
                <p className="text-gray-700 mt-2 font-inter">
                  Depending on your industry, you may need to obtain various
                  licenses and permits to legally operate your business in the
                  UK. For example, food businesses require a license from the
                  Food Standards Agency (FSA), while financial services require
                  approval from the Financial Conduct Authority (FCA). Business
                  World will help you identify and apply for the necessary
                  licenses and permits.
                </p>
              </div>
            </div>

            <div ref={(el) => (sectionRefs.current[5] = el)} className="mb-8">
              <div className="">
                <hr className="border-2 border-t border-[#2BB361] my-6" />
                <h2 className="xl:text-3xl lg:text-3xl text-2xl font-bold mb-4  font-rajdhani ">
                  Open a Corporate Bank Account
                </h2>
                <p className="text-gray-700 mt-2 font-inter">
                  Opening a corporate bank account is essential for managing
                  your company's finances. The UK offers a variety of banking
                  options with features such as online banking, international
                  money transfers and business loans. Business World will assist
                  you in selecting the best bank for your business needs and
                  help you open your account efficiently.
                </p>
              </div>
            </div>

            <div ref={(el) => (sectionRefs.current[6] = el)} className="mb-8">
              <div className="">
                <hr className="border-2 border-t border-[#2BB361] my-6" />
                <h2 className="xl:text-3xl lg:text-3xl text-2xl font-bold mb-4  font-rajdhani ">
                  Register for Taxes
                </h2>
                <p className="text-gray-700 mt-2 font-inter">
                  After registering your business, you must register for taxes
                  with HM Revenue and Customs (HMRC). This includes Corporation
                  Tax, VAT (if your annual turnover exceeds £85,000) and PAYE
                  (if you have employees). Business World will guide you through
                  the tax registration process to ensure compliance with all tax
                  obligations.
                </p>
              </div>
            </div>

            <div ref={(el) => (sectionRefs.current[7] = el)} className="mb-8">
              <div className="">
                <hr className="border-2 border-t border-[#2BB361] my-6" />

                <div className="xl:flex xl:space-x-9 lg:flex lg:space-x-9 py-10">
                  <div className="flex flex-col">
                    <h2 className="xl:text-3xl lg:text-3xl text-2xl font-bold mb-4 font-rajdhani">
                      Types of Business Entities for Company Registration in the
                      UK
                    </h2>
                    <a className="bg-gradient-to-r from-[#5ab1ea] to-[#26B351] hover:text-black border hover:border-black hover:bg-gradient-to-r hover:from-[#fafbfc] hover:to-[#ffffff] py-1.5  px-5 w-44 text-2xl font-semibold font-inter text-white rounded-xl mt-2">
                      Contact Us
                    </a>
                  </div>
                  <img src="/usa8.png " className="xl:h-80 xl:w-96 lg:h-80 lg:w-96 mt-4 xl:mt-0 lg:mt-0" />
                </div>

                <p className="text-gray-700 mt-2 font-inter">
                  When registering a business in the UK, it is essential to
                  choose the right business entity, as each type has distinct
                  legal and tax implications. The most common business
                  structures include:
                </p>
                <div className="max-w-4xl 2xl:max-w-full 2xl:px-40 mx-auto mt-5 mb-10 md:px-5 xl:px-0 lg:px-0">
                  <p className="text-gray-700 mt-2 font-inter">
                    When registering a business in the UK, it is essential to
                    choose the right business entity, as each type has distinct
                    legal and tax implications. The most common business
                    structures include:
                  </p>

                  <ul className="text-gray-700 mt-4 list-disc list-inside">
                    <li className="font-inter">
                      <span className="text-green-600 font-semibold">
                        Private Limited Company (Ltd):
                      </span>
                      A Ltd company offers limited liability protection to its
                      shareholders and is the most popular business structure in
                      the UK due to its credibility and tax benefits.
                    </li>
                    <li>
                      <span className="text-green-600 font-semibold">
                        Public Limited Company (PLC):
                      </span>
                      A PLC can offer its shares to the public and is suitable
                      for larger businesses that intend to raise capital by
                      issuing shares.
                    </li>
                    <li>
                      <span className="text-green-600 font-semibold font-inter">
                        Limited Liability Partnership (LLP):
                      </span>
                      An LLP combines the flexibility of a partnership with the
                      limited liability of a company. It is suitable for
                      professional services firms.
                    </li>
                    <li>
                      <span className="text-green-600 font-semibold font-inter">
                        Branch Office:
                      </span>
                      A branch office is an extension of a foreign company in
                      the UK. It is not a separate legal entity, meaning the
                      parent company assumes full responsibility for its
                      liabilities and operations.
                    </li>
                    <li>
                      <span className="text-green-600 font-semibold font-inter">
                        Representative Office:
                      </span>
                      A Representative Office is a temporary setup for foreign
                      companies exploring business opportunities in the UK. It
                      cannot engage in commercial activities.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </>
        </div>
      </div>

            <section className="relative text-black xl:py-12 lg:py-12 px-4 sm:px-6 md:px-24">
                <div className="container mx-auto flex flex-col md:flex-col lg:flex-row items-center gap-8">
                    {/* Left Section - Text Content (Remains Above in Tablets) */}
                    <div className="w-full md:w-full lg:w-1/2 text-left font-rajdhani order-none">
                        <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
                            Contact Our Experienced Advisors Today!
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Give us a call or chat over WhatsApp with our UK-based business consultants.
                        </p>
                        <h3 className="text-xl font-bold mb-4 font-rajdhani">Instant Support</h3>
                        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4" data-aos="fade-down">
                            <button
                                className="bg-green-500 text-white px-4 sm:px-6 py-3 rounded-lg flex items-center justify-center hover:bg-green-600 font-rajdhani text-sm sm:text-lg font-bold w-full sm:w-auto"
                                onClick={() => window.location.href = "https://api.whatsapp.com/send/?phone=%2B919823123103&text=+Hi+there+%0A++++&type=phone_number&app_absent=0"}
                            >
                                💬 Chat on WhatsApp
                            </button>

                            <button
                                className="bg-blue-700 text-white px-4 sm:px-6 py-3 rounded-lg flex items-center justify-center hover:bg-blue-800 font-rajdhani font-bold text-sm sm:text-lg w-full sm:w-auto"
                                onClick={() => window.location.href = "tel:+1918793947909"}
                            >
                                📞 Request a Callback
                            </button>
                        </div>
                    </div>

          <div className="w-full md:w-full lg:w-1/2 flex justify-center md:justify-center  lg:justify-end order-1 md:order-none">
            <Servicescontactform />
          </div>
        </div>
      </section>

      <div className="container mt-12 py-10 px-4 sm:px-6">
        <h2 className="text-center text-black text-2xl lg:text-4xl font-bold font-rajdhani mb-8">
          Success Stories from <span className="text-[#26B351]">Our</span>{" "}
          Satisfied Customers
        </h2>

                {/* Outer Box for Full Testimonial Section */}
                <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between py-8 px-6 sm:px-10 lg:px-14 gap-10">

                    {/* Left-Side Circular Image */}
                    <div className="relative flex justify-center items-center lg:mr-12">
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

            <div className="absolute right-0 sm:right-[-20px] top-[35%] transform -translate-y-1/2 hidden sm:block">
              <img
                src="/testimonial1.png"
                className="w-16 sm:w-20 h-16 sm:h-20"
                alt="Testimonial"
              />
            </div>
          </div>

          <div className="w-full max-w-[650px]">
            <Slider {...settings}>
              {Singapores.map((Singapore, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center lg:text-left bg-gradient-to-bl from-[#c4f0ff] to-[#befad0] border border-gray-300 rounded-xl p-6 sm:p-8 w-full shadow-sm"
                >
                  <div className="mb-4">
                    <img
                      src={Singapore.image}
                      alt="Client"
                      className="w-20 sm:w-24 h-20 sm:h-24 object-cover rounded-full shadow-md border-2 border-[#26B351]"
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




            <section className="xl:py-20 lg:py-20 py-6 px-4 sm:px-10 lg:px-20">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Left Section - Images */}
                    <div
                        className="relative "
                        data-aos="fade-down-right"
                    >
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

          <div>
            <h3 className="uppercase text-md sm:text-lg font-semibold text-gray-600 mb-2 font-inter">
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

      <div className="px-4 sm:px-10 py-8 sm:py-10">
        <div className="bg-gradient-to-bl from-[#26B351] to-[#1983C6] py-10 text-center rounded-2xl space-y-4">
          <p className="text-white text-lg sm:text-2xl font-semibold font-rajdhani">
            Let Business World Simplify the Process of Registering Companies,
            <br className="hidden sm:block" />
            Obtaining Licenses & Expanding Globally
          </p>

          <div className="py-4" data-aos="flip-up">
            <a
              href="/contact"
              className="bg-white py-3 px-4 rounded-full text-md sm:text-lg text-[#0C0B36] font-semibold font-inter hover:text-white hover:bg-[#1983C6] hover:ring-1 ring-white"
            >
              Business Inquiry
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default United_kingdom_services;

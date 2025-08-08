import { FaBullseye } from "react-icons/fa";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import React, { useEffect, useState, useRef } from "react";
import { HiArrowRight } from "react-icons/hi";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "aos/dist/aos.css";
import Servicescontactform from "@/components/Servicescontactform";
import { FaChartLine, FaPencilRuler, FaTruckLoading } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import { FaPlus, FaMinus, FaPlay } from "react-icons/fa";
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
const Hongkongs = [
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
const Hongkong = () => {
  const [activeTab, setActiveTab] = useState("mission");

  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef([]);
  const contentRef = useRef(null);
  const titleRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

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

  const faqItems = [
    {
      question:
        "What services do you offer for business registration in Hong Kong?",
      answer:
        "We provide comprehensive services including company incorporation, business bank account setup, tax registration and ongoing business support.",
    },
    {
      question:
        "How should I start the procedure of registering my business in Hong Kong?",
      answer:
        "You can start by choosing a business structure, selecting a company name and submitting the necessary documents to the Hong Kong Companies Registry. Business World will assist you at every step.",
    },
    {
      question: "How long does it take to register a company in Hong Kong?",
      answer:
        "The registration process usually takes 5 to 7 working days, depending on the type of business entity and document submission.",
    },
    {
      question: "How long will it take to resolve my query?",
      answer:
        "Business World aims to respond to all inquiries within 24 to 48 hours, ensuring a smooth and efficient process.",
    },
  ];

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
  const [rotation, setRotation] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => prev + 1);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="bg-slate-50 mt-14">
        <div className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[650px] flex items-center justify-center">
          <div
            className="absolute inset-0 w-full h-full bg-center bg-cover"
            data-aos="fade-down"
            style={{
              backgroundImage: `url('/hong-kong.jpg')`,
            }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-30"></div>
          </div>
          <div className="absolute mt-12 text-xs text-white top-4 left-2 sm:left-6 sm:text-sm md:text-md font-inter sm:mt-24">
            <a
              href="/"
              className="px-2 text-white transition duration-300 hover:underline hover:border hover:border-white hover:rounded-md font-rajdhani"
            >
              Home
            </a>{" "}
            &gt;
            <a
              href="/hongkong_services"
              className="ml-1 text-white hover:underline font-rajdhani"
            >
              Hong Kong
            </a>
          </div>

          <div className="absolute flex items-center justify-center w-full px-4">
            <h1 className="inline-block px-6 py-3 text-xl font-bold text-center text-white bg-gray-900 sm:text-3xl md:text-5xl lg:text-6xl bg-opacity-80 rounded-2xl sm:px-8 sm:py-4 font-rajdhani md:text-left">
              Hong Kong
            </h1>
          </div>
        </div>

        <div className="container grid items-center grid-cols-1 gap-10 px-6 py-10 mx-auto mt-10 sm:px-10 lg:px-14 md:grid-cols-2">
          <div className="relative flex justify-center md:justify-start">
            <div className="relative w-full max-w-[500px]">
              <img
                src="/uk_2.png"
                alt="Finance Consulting"
                className="rounded-lg w-full h-auto max-w-[500px] md:h-[400px]"
              />

              <div
                className="absolute h-20 px-4 py-2 text-center text-white bg-blue-600 bottom-4 left-4 sm:h-24 rounded-2xl"
                data-aos="flip-left"
                data-aos-easing="ease-out-cubic"
                data-aos-duration="2000"
              >
                <h2 className="text-2xl font-bold sm:text-3xl font-rajdhani">
                  15
                </h2>
                <p className="text-md sm:text-lg font-rajdhani">
                  Years experience
                </p>
              </div>
            </div>
          </div>

          <div className=" md:text-left">
            <h1 className="mt-6 text-2xl font-bold sm:text-3xl lg:text-4xl md:mt-0 font-rajdhani">
              Launch in Hong Kong with Business World
            </h1>
            <p className="mt-4 text-sm text-gray-600 font-inter sm:text-base">
              Establish your business in Hong Kong with Business Worlds. We
              provide comprehensive support from registration to continuous
              assistance ensuring your success in the dynamic Hong Kong market.
            </p>

                        {/* Grid Icons Section */}
                        <div className="grid grid-cols-1 gap-4 mt-8 sm:grid-cols-2">
                            <div className="w-full p-4 text-center transition bg-green-400 rounded-lg cursor-pointer sm:w-40 xl:ml-20 lg:ml-20">
                                <img
                                    src="/hongkong9.jpg"
                                    alt="Business Registration Icon"
                                    className="w-10 h-10 mx-auto mb-2"
                                />
                                <h3 className="text-sm font-semibold sm:text-lg font-rajdhani">Business Registration</h3>
                            </div>
                            <div className="w-full p-4 text-center transition bg-green-400 rounded-lg cursor-pointer sm:w-40">
                                <img
                                    src="/uk_5.png"
                                    alt="Compliance Support Icon"
                                    className="w-10 h-10 mx-auto mb-2"
                                />
                                <h3 className="text-sm font-semibold sm:text-lg font-rajdhani">Ongoing Compliance Support</h3>
                            </div>
                        </div>
                    </div>
                </div>


        <div className="py-10" data-aos="fade-down">
          <div className="max-w-5xl mx-auto text-center font-rajdhani">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              How to Register a Business in
              <span className="text-[#23A86A]"> Hong Kong?</span>
            </h2>
          </div>

          <div className="relative grid max-w-5xl grid-cols-1 gap-6 mx-auto mt-10 sm:grid-cols-2 lg:grid-cols-4 sm:mt-16">
            <div className="relative text-center">
              <div className="w-16 h-16 mx-auto flex items-center justify-center border-2 border-gray-300 rounded-full text-gray-600 text-xl font-semibold cursor-pointer hover:bg-[#1982C5] hover:text-white">
                01
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                Choose a Business Name & Reserve It
              </h3>
              <p className="text-sm text-gray-600">
                Select a unique business name and register it with the Hong Kong
                Companies Registry.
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

            <div className="relative text-center">
              <div className="w-16 h-16 mx-auto flex items-center justify-center border-2 border-gray-300 rounded-full text-gray-600 text-xl font-semibold cursor-pointer hover:bg-[#1982C5] hover:text-white">
                02
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                Choose a Business Structure
              </h3>
              <p className="text-sm text-gray-600">
                Decide on the structure: Private Limited Company, Sole
                Proprietorshipor Partnership.
              </p>

              <svg
                className="hidden lg:block absolute left-[80%] top-6 w-32 h-10"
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
            </div>

            <div className="relative text-center">
              <div className="w-16 h-16 mx-auto flex items-center justify-center border-2 border-gray-300 rounded-full text-gray-600 text-xl font-semibold cursor-pointer hover:bg-[#1982C5] hover:text-white">
                03
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                Prepare Business Documents
              </h3>
              <p className="text-sm text-gray-600">
                Submit the Incorporation Form, Articles of Association
                Director/Shareholder details.
              </p>

              <svg
                className="hidden lg:block absolute left-[80%] top-6 w-32 h-10"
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
            </div>

            <div className="relative text-center">
              <div className="w-16 h-16 mx-auto flex items-center justify-center border-2 border-gray-300 rounded-full text-gray-600 text-xl font-semibold cursor-pointer hover:bg-[#1982C5] hover:text-white">
                04
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                Register Your Company
              </h3>
              <p className="text-sm text-gray-600">
                Submit incorporation documents to the Companies Registry and
                obtain a Business Registration Certificate.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col min-h-screen px-4 py-10 lg:flex-row sm:px-6 lg:px-10">
          <div
            ref={titleRef}
            className="sticky hidden h-screen overflow-y-auto lg:block top-20"
          >
            <ul className="space-y-2">
              {[
                "Choose a Business Structure",
                "Choose a Business Name",
                "Register an Address",
                "Register with the Companies Registry",
                "Obtain Licenses and Permits",
                "Open a Corporate Bank Account",
                "Register for Taxes",
                "Types of Business Entities",
              ].map((step, index) => (
                <li
                  key={index}
                  onClick={() => scrollToSection(index)}
                  className={`cursor-pointer p-2 ${
                    activeIndex === index
                      ? "bg-[#40a9ef] text-white"
                      : "bg-white text-[#1A81C5]"
                  } rounded-md border border-black font-arimo font-semibold`}
                >
                  Step {index + 1}: {step}
                </li>
              ))}
            </ul>
          </div>

                    {/* Content Section */}
                    <div ref={contentRef} className="h-screen px-4 overflow-y-auto xl:w-3/4 sm:px-6 lg:px-10">
                        {[
                            {
                                title: "Choose a Business Structure",
                                content:
                                    "The first step in registering a company in Hong Kong is to decide on the type of business structure you want to establish. Common structures include Private Limited Company (Ltd), Sole Proprietorship and Partnership. Each structure has its own legal and tax implications. Business World will help you determine the best structure for your business based on your needs and goals.",
                                img: "/Business-Structure.png",
                            },
                            {
                                title: "Choose a Business Name and Register It",
                                content:
                                    "Next, you need to choose a unique and appropriate name for your business. The name must not be similar to any existing company names and must comply with the naming guidelines set by the Hong Kong Companies Registry. Business World can assist you in choosing and registering a suitable name for your business.",
                            },
                            {
                                title: "Register an Address",
                                content:
                                    "You will need a registered office address in Hong Kong to register your business. This address will be used for official correspondence and must be a physical location (not a P.O. Box). Business World will help you find and register a suitable business address that meets Hong Kong's requirements.",
                            },
                            {
                                title: "Register with the Companies Registry",
                                content:
                                    "You will need to register your business with the Hong Kong Companies Registry, the official registrar of companies. This typically involves submitting incorporation documents such as the Articles of Association and details of directors and shareholders. Business World will handle the submission of your registration documents and ensure compliance with Hong Kong's regulations.",
                            },
                            {
                                title: "Obtain Necessary Licenses and Permits",
                                content:
                                    "Depending on your industry, you may need to obtain various licenses and permits to legally operate your business in Hong Kong. For example, financial services require approval from the Hong Kong Monetary Authority (HKMA) and restaurants require a license from the Food and Environmental Hygiene Department (FEHD). Business World will help you identify and apply for the necessary licenses and permits.",
                            },
                            {
                                title: "Open a Corporate Bank Account",
                                content:
                                    "Opening a corporate bank account is essential for managing your company's finances. Hong Kong offers a variety of banking options with features such as international money transfers, multi-currency accounts and business loans. Business World will assist you in selecting the best bank for your business needs and help you open your account efficiently.",
                            },
                            {
                                title: "Register for Taxes",
                                content:
                                    "After registering your business, you must register for taxes with the Hong Kong Inland Revenue Department (IRD). This includes Profits Tax, Salaries Tax and Employer Obligations. Business World will guide you through the tax registration process to ensure compliance with all tax obligations.",
                            },
                            {
                                title: "Types of Business Entities for Company Registration in Hong Kong",
                                content:
                                    "When registering a business in Hong Kong, it is essential to choose the right business entity, as each type has distinct legal and tax implications. The most common business structures include Private Limited Company (Ltd), Sole Proprietorship, Partnership, Branch Office and Representative Office.",
                                img: "/detail.png",
                            },
                        ].map((section, index) => (
                            <div key={index} ref={(el) => (sectionRefs.current[index] = el)} className="mb-8">
                                <div className="p-6 bg-white rounded-lg shadow-md">
                                    <h2 className="mb-4 text-2xl font-bold sm:text-3xl font-rajdhani">{section.title}</h2>
                                    {section.img && <img src={section.img} className="object-cover w-auto h-auto max-h-60" />}
                                    <p className="mt-2 text-gray-700 font-inter">{section.content}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

        <section className="relative px-4 py-12 text-black sm:px-6 lg:px-20 ">
          <div className="container flex flex-col items-center mx-auto space-y-10 lg:flex-row lg:space-y-0 lg:space-x-12">
            <div className="w-full text-left lg:w-1/2 font-rajdhani">
              <h2 className="mb-4 text-3xl font-extrabold sm:text-4xl">
                Contact Our Experienced Advisors{" "}
                <span className="text-[#1A82C3]">Today!</span>
              </h2>
              <p className="mb-6 text-gray-600">
                Give us a call or chat over WhatsApp with our UK-based business
                consultants.
              </p>
              <h3 className="mb-4 text-lg font-bold sm:text-xl">
                Instant Support
              </h3>

              <div
  className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4"
  data-aos="fade-down"
>
  {/* WhatsApp Button */}
  <a
    href="https://api.whatsapp.com/send/?phone=%2B919823123103&text=+Hi+there+%0A++++&type=phone_number&app_absent=0"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center justify-center w-full px-6 py-3 text-lg font-bold text-white bg-green-500 rounded-lg hover:bg-green-600 font-rajdhani sm:w-auto"
  >
    💬 Chat on WhatsApp
  </a>

  {/* Call Button */}
  <a
    href="tel:+919823123103"
    className="flex items-center justify-center w-full px-6 py-3 text-lg font-bold text-white bg-blue-700 rounded-lg hover:bg-blue-800 font-rajdhani sm:w-auto"
  >
    📞 Request a Callback
  </a>
</div>

            </div>

            <div className="flex justify-center w-full lg:w-1/2 lg:justify-end">
              <div className="w-full sm:w-[90%] md:w-[80%] lg:w-auto">
                <Servicescontactform />
              </div>
            </div>
          </div>
        </section>

                <div className="flex flex-col items-start gap-8 p-6 mt-10 lg:flex-row sm:p-8 md:p-10 lg:p-14 lg:mt-0">

                    {/* Left Side - FAQ List */}
                    <div className="w-full space-y-4 lg:w-1/2">
                        <h2 className="mb-6 text-3xl font-bold text-center sm:text-4xl font-rajdhani">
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
                  <span className="text-lg font-medium sm:text-xl">
                    {faq.question}
                  </span>
                  {activeIndex === index ? (
                    <FaMinus className="text-xl text-gray-900" />
                  ) : (
                    <FaPlus className="text-xl text-white" />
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

                    {/* Right Side - Mission & Vision Section */}
                    <div className="w-full px-6 py-12 mt-16 bg-white rounded-lg shadow-md lg:w-1/2 sm:px-10 lg:px-16">

                        {/* Mission & Vision Toggle Buttons */}
                        <div className="flex flex-col mb-6 space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
                            <button
                                className={`w-full sm:w-auto px-6 py-3 rounded-full font-semibold shadow-sm transition-all ${activeTab === "mission"
                                    ? "bg-black text-white"
                                    : "bg-white border border-gray-300 text-black"
                                    }`}
                                onClick={() => setActiveTab("mission")}
                            >
                                OUR MISSION
                            </button>
                            <button
                                className={`w-full sm:w-auto px-6 py-3 rounded-full font-semibold shadow-sm transition-all ${activeTab === "vision"
                                    ? "bg-black text-white"
                                    : "bg-white border border-gray-300 text-black"
                                    }`}
                                onClick={() => setActiveTab("vision")}
                            >
                                OUR VISION
                            </button>
                        </div>

            {activeTab === "mission" && (
              <div>
                <h2 className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
                  Our Mission
                </h2>
                <p className="mt-4 text-gray-600">
                  We aim to provide financial security and protection for our
                  clients, ensure fairness to our agents, respect and
                  opportunity for our employees and continuously add value and
                  reward teams.
                </p>
                <ul className="mt-6 space-y-2">
                  <li className="flex items-center space-x-2 text-gray-800">
                    <span className="text-lg text-blue-500">✔</span>
                    <span className="font-medium">Business document</span>
                  </li>
                  <li className="flex items-center space-x-2 text-gray-800">
                    <span className="text-lg text-blue-500">✔</span>
                    <span className="font-medium">Strategic planning</span>
                  </li>
                  <li className="flex items-center space-x-2 text-gray-800">
                    <span className="text-lg text-blue-500">✔</span>
                    <span className="font-medium">
                      Financial security and protection
                    </span>
                  </li>
                </ul>
              </div>
            )}

            {activeTab === "vision" && (
              <div>
                <h2 className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
                  Our Vision
                </h2>
                <p className="mt-4 text-gray-600">
                  Our vision is to innovate and lead in providing comprehensive
                  financial solutions, fostering a culture of growth and trust,
                  and making strategic planning accessible for businesses
                  worldwide.
                </p>
                <ul className="mt-6 space-y-2">
                  <li className="flex items-center space-x-2 text-gray-800">
                    <span className="text-lg text-blue-500">✔</span>
                    <span className="font-medium">Innovation in finance</span>
                  </li>
                  <li className="flex items-center space-x-2 text-gray-800">
                    <span className="text-lg text-blue-500">✔</span>
                    <span className="font-medium">
                      Global business strategies
                    </span>
                  </li>
                  <li className="flex items-center space-x-2 text-gray-800">
                    <span className="text-lg text-blue-500">✔</span>
                    <span className="font-medium">
                      Building a sustainable future
                    </span>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="container px-4 py-10 mt-12 sm:px-6 md:px-10">
          <h2 className="mb-8 text-xl font-bold text-center text-black sm:text-2xl md:text-3xl lg:text-4xl font-rajdhani">
            Success Stories from <span className="text-[#26B351]">Our</span>{" "}
            Satisfied Customers
          </h2>

                    {/* Outer Box for Full Testimonial Section */}
                    <div className="flex flex-col items-center justify-center px-2 py-8 space-y-8 lg:flex-row lg:justify-between sm:px-6 md:px-10 lg:px-14 lg:space-y-0">
                        {/* Left-Side Circular Image */}
                        <div className="relative flex items-center justify-center lg:mr-12">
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

              <div className="absolute right-0 top-[40%] transform -translate-y-1/2 hidden sm:block">
                <img
                  src="/testimonial1.png"
                  className="h-auto w-14 sm:w-16 md:w-20"
                  alt="Testimonial"
                />
              </div>
            </div>

            <div className="w-full lg:w-[650px]">
              <Slider {...settings}>
                {Singapores.map((Singapore, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center text-center lg:text-left bg-gradient-to-bl from-[#c4f0ff] to-[#befad0] border border-gray-300 rounded-xl p-4 sm:p-6 md:p-8 w-full shadow-sm"
                  >
                    <div className="mb-4">
                      <img
                        src={Singapore.image}
                        alt="Client"
                        className="w-16 sm:w-20 md:w-24 h-16 sm:h-20 md:h-24 object-cover rounded-full shadow-md border-2 border-[#26B351]"
                      />
                    </div>

                    <div className="flex justify-center mb-2 lg:justify-start">
                      {Array.from({ length: Singapore.rating }).map((_, i) => (
                        <span
                          key={i}
                          className="text-[#FFCC00] text-sm sm:text-lg"
                        >
                          ★
                        </span>
                      ))}
                    </div>

                    <h3 className="font-bold text-black text-md sm:text-lg font-rajdhani">
                      {Singapore.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-gray-600 sm:text-sm font-inter">
                      {Singapore.description}
                    </p>

                    <div className="mt-4">
                      <p className="text-sm font-bold text-black sm:text-md font-rajdhani">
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

        <div className="px-4 py-6 mt-6 sm:px-6 md:px-10 sm:mt-10">
          <div className="bg-gradient-to-bl from-[#26B351] to-[#1983C6] py-8 sm:py-10 text-center rounded-2xl space-y-4">
            <p className="px-4 text-xl font-semibold leading-relaxed text-white sm:text-2xl font-rajdhani sm:px-8 md:px-16">
              Let Business World Simplify the Process of Registering Companies,
              <br className="hidden sm:block" /> Obtaining Licenses & Expanding
              Globally
            </p>

            <div className="py-3">
              <a
                href="/contact"
                className="bg-white py-3 px-6 sm:px-8 rounded-full text-lg sm:text-xl text-[#0C0B36] font-semibold font-inter hover:text-white hover:bg-[#1983C6] hover:ring-1 ring-white transition-all"
              >
                Business Inquiry
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hongkong;

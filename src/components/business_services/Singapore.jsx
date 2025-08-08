import { FaBullseye } from "react-icons/fa";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import React, { useState, useEffect, useRef } from "react";
import { HiArrowRight } from "react-icons/hi";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Layout from "@/components/Layout";
import AOS from "aos";
import "aos/dist/aos.css";
import Servicesform from "@/components/Servicesform";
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

const faqItems = [
  {
    question:
      "What services do you offer for business registration in Singapore?",
    answer:
      "Business World provides end-to-end services for business registration in Singapore, including selecting the right business entity, company name approval, ACRA registration, corporate bank account setup, tax registration and ongoing compliance support.",
  },
  {
    question:
      "How do I start the process of registering my business in Singapore?",
    answer:
      "To begin, contact Business World for a free consultation. Our experts will assess your requirements and guide you through company incorporation, required documentation and legal compliance.",
  },
  {
    question: "How long does it take to register a company in Singapore?",
    answer:
      "The registration process in Singapore usually takes 1 to 3 business days, provided all necessary documents are in order. Business World ensures a smooth and hassle-free incorporation process.",
  },
  {
    question: "How long will it take to resolve my query?",
    answer:
      "Our support team is dedicated to addressing your queries within 24 to 48 hours. You can reach us via email, phoneor our website chat support.",
  },
];

const Singapore = () => {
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

  return (
    <>
      <div className="bg-slate-50">
        <div className="relative w-full h-[300px] sm:h-[550px] md:h-[650px] mt-10 sm:mt-14 flex items-center">
          <div
            className="relative w-full h-full bg-cover bg-center"
            data-aos="fade-down"
            style={{
              backgroundImage: `linear-gradient(to right, #E9F6F3 , rgba(25, 150, 70, 0.3) 40%, rgba(25, 150, 70, 0.3) 58%, transparent), url('/singapore-services-1.jpg')`,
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
              href="/singapore"
              className="hover:underline text-white font-rajdhani ml-1"
            >
              Singapore
            </a>
          </div>

          <div
            className="absolute text-white text-center sm:text-left xl:ml-[500px] bg-black bg-opacity-50 p-2 sm:p-4 rounded-lg w-[90%] sm:w-auto mx-2 sm:mx-auto"
            data-aos="flip-left"
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl  font-bold font-rajdhani">
              Singapore
            </h1>
          </div>
        </div>

        <div className="xl:px-16 lg:px-16 px-4 xl:py-20 lg:py-20 py-10">
          <div className="xl:flex lg:flex xl:space-x-10 lg:space-x-10 ">
            <div className="relative xl:w-2/3 lg:w-2/3">
              <img
                src="/usa8.png"
                className="xl:h-[430px] xl:w-full lg:h-[430px] lg:w-full object-cover rounded-lg"
              />

              <div className="xl:absolute bottom-0 xl:left-1/2 lg:left-1/2 transform  xl:translate-x-1/2 lg:translate-x-1/2 xl:translate-y-1/3 lg:translate-y-1/3 bg-green-400 bg-opacity-90 p-4 rounded-xl  transition flex px-10 w-96  h-44 items-center mt-4 xl:mt-0 lg:mt-0">
                <div className="flex flex-col text-start">
                  <img
                    src="/business.png"
                    alt="Business Registration Icon"
                    className="mb-2 h-10 w-10"
                  />
                  <h3 className="text-lg font-semibold font-rajdhani text-white">
                    Business Registration
                  </h3>
                </div>

                <div className="flex flex-col text-start">
                  <img
                    src="/technical-support.png"
                    alt="Compliance Support Icon"
                    className="mb-2 h-12 w-12"
                  />
                  <h3 className="text-lg font-semibold font-rajdhani text-white">
                    Ongoing Compliance Support
                  </h3>
                </div>
              </div>
            </div>
            <div className="flex flex-col xl:w-1/2 lg:w-1/2">
              <h1 className="xl:text-4xl lg:text-4xl text-2xl font-bold mt-10 font-rajdhani">
                Launch in the Singapore with Business World
              </h1>
              <p className="mt-4 text-gray-600 font-inter">
                Set up your business in Singapore with Business Worlds. Our
                complete services cover every aspect, from incorporation to
                ongoing support, guaranteeing your success in the thriving
                Singaporean market.
              </p>
            </div>
          </div>{" "}
        </div>

        <div className="xl:px-16 lg:px-16 px-4 xl:py-10 lg:py-10 space-y-3">
          <h1 className="xl:text-3xl lg:text-3xl text-xl font-rajdhani font-bold">
            What Is a Business License in Singapore? Why Register Your Company
            in Singapore?
          </h1>
          <p className="font-inter">
            Singapore is one of the world's most business-friendly countries,
            known for its strategic location, robust economy and ease of doing
            business. With its pro-business policies, excellent infrastructure
            and access to global markets, Singapore offers a conducive
            environment for businesses to thrive. Here are some key reasons to
            consider registering your business in Singapore.
          </p>

          <h1 className="xl:text-3xl lg:text-3xl text-xl font-rajdhani font-bold xl:mt-4 lg:mt-4">
            Strategic Location and Global Connectivity
          </h1>
          <p className="font-inter">
            Singapore is a global hub for trade and commerce, offering easy
            access to major markets in Asia and beyond. Its world-class
            infrastructure and connectivity make it an ideal location for
            businesses looking to expand internationally.
          </p>
        </div>

        <div className="flex min-h-screen px-10 py-14 ">
          <div
            ref={titleRef}
            className="hidden lg:block   sticky top-20 h-screen overflow-y-auto"
          >
            <ul className="space-y-2">
              <li
                onClick={() => scrollToSection(0)}
                className={`cursor-pointer p-2 ${
                  activeIndex === 0
                    ? "bg-[#40a9ef] text-white"
                    : "bg-white  text-[#1A81C5]"
                } rounded-md border border-black font-arimo font-semibold`}
              >
                Step 1: Choose a Business Structure
              </li>
              <li
                onClick={() => scrollToSection(1)}
                className={`cursor-pointer p-2 ${
                  activeIndex === 1
                    ? "bg-[#40a9ef] text-white"
                    : "bg-white  text-[#1A81C5]"
                } rounded-md border border-black font-arimo font-semibold`}
              >
                Step 2: Choose a Business Name
              </li>
              <li
                onClick={() => scrollToSection(2)}
                className={`cursor-pointer p-2 ${
                  activeIndex === 2
                    ? "bg-[#40a9ef] text-white"
                    : "bg-white  text-[#1A81C5]"
                }  rounded-md border border-black font-arimo font-semibold`}
              >
                Step 3: Register an Address
              </li>
              <li
                onClick={() => scrollToSection(3)}
                className={`cursor-pointer p-2 ${
                  activeIndex === 3
                    ? "bg-[#40a9ef] text-white"
                    : "bg-white  text-[#1A81C5]"
                }  rounded-md border border-black font-arimo font-semibold`}
              >
                Step 4: Register with ACRA
              </li>
              <li
                onClick={() => scrollToSection(4)}
                className={`cursor-pointer p-2 ${
                  activeIndex === 4
                    ? "bg-[#40a9ef] text-white"
                    : "bg-white  text-[#1A81C5]"
                } rounded-md border border-black font-arimo font-semibold`}
              >
                Step 5: Obtain Licenses and Permits
              </li>
              <li
                onClick={() => scrollToSection(5)}
                className={`cursor-pointer p-2 ${
                  activeIndex === 5
                    ? "bg-[#40a9ef] text-white"
                    : "bg-white  text-[#1A81C5]"
                }  rounded-md border border-black font-arimo font-semibold`}
              >
                Step 6: Open a Corporate Bank Account
              </li>
              <li
                onClick={() => scrollToSection(6)}
                className={`cursor-pointer p-2 ${
                  activeIndex === 6
                    ? "bg-[#40a9ef] text-white"
                    : "bg-white  text-[#1A81C5]"
                }  rounded-md border border-black font-arimo font-semibold`}
              >
                Step 7: Register for Taxes
              </li>
              <li
                onClick={() => scrollToSection(7)}
                className={`cursor-pointer p-2 ${
                  activeIndex === 7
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
                    <div className="xl:flex lg:flex flex-col">
                      <h2 className="xl:text-3xl lg:text-3xl text-2xl font-bold mb-4 font-rajdhani">
                        Choose a Business Structure
                      </h2>
                      <a href="/contact" className="bg-gradient-to-r from-[#5ab1ea] to-[#26B351] hover:text-black border hover:border-black hover:bg-gradient-to-r hover:from-[#fafbfc] hover:to-[#ffffff] py-1.5  px-5 w-44 text-2xl font-semibold font-inter text-white rounded-xl mt-2">
                        Contact Us
                      </a>
                    </div>
                    <img
                      src="/Business-Structure.png"
                      className="xl:h-60 lg:h-60 mt-5 xl:mt-0 lg:mt-0"
                    />
                  </div>
                  <p className="text-gray-700 mt-2 font-inter">
                    The first step in registering a company in Singapore is to
                    decide on the type of business structure you want to
                    establish. Common structures include Private Limited Company
                    (Pte Ltd), Sole Proprietorship and Limited Liability
                    Partnership (LLP). Each structure has its own legal and tax
                    implications.
                    <span className="text-green-600 font-bold">
                      {" "}
                      Business World
                    </span>{" "}
                    will help you determine the best structure for your business
                    based on your needs and goals.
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
                    Next, you need to choose a unique and appropriate name for
                    your business. The name must not be similar to any existing
                    company names and must comply with the naming guidelines set
                    by the Accounting and Corporate Regulatory Authority (ACRA).
                    Business World can assist you in choosing and registering a
                    suitable name for your business.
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
                    You will need a registered office address in Singapore to
                    register your business. This address will be used for
                    official correspondence and must be a physical location (not
                    a P.O. Box). Business World will help you find and register
                    a suitable business address that meets Singapore's
                    requirements.
                  </p>
                </div>
              </div>

              <div ref={(el) => (sectionRefs.current[3] = el)} className="mb-8">
                <div className="">
                  <hr className="border-2 border-t border-[#2BB361] my-6" />
                  <h2 className="xl:text-3xl lg:text-3xl text-2xl font-bold mb-4  font-rajdhani ">
                    Register with ACRA
                  </h2>
                  <p className="text-gray-700 mt-2 font-inter">
                    You will need to register your business with the Accounting
                    and Corporate Regulatory Authority (ACRA), the official
                    registrar of companies in Singapore. This typically involves
                    submitting incorporation documents such as the company
                    constitution and details of directors and shareholders.
                    Business World will handle the submission of your
                    registration documents and ensure compliance with
                    Singapore's regulations.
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
                    licenses and permits to legally operate your business in
                    Singapore. For example, food businesses require a license
                    from the Singapore Food Agency (SFA), while financial
                    services require approval from the Monetary Authority of
                    Singapore (MAS). Business World will help you identify and
                    apply for the necessary licenses and permits.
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
                    your company's finances. Singapore offers a variety of
                    banking options with features such as online banking,
                    international money transfers and business loans. Business
                    World will assist you in selecting the best bank for your
                    business needs and help you open your account efficiently.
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
                    with the Inland Revenue Authority of Singapore (IRAS). This
                    includes Goods and Services Tax (GST) if your annual
                    turnover exceeds SGD 1 million. Business World will guide
                    you through the tax registration process to ensure
                    compliance with all tax obligations.
                  </p>
                </div>
              </div>

              <div ref={(el) => (sectionRefs.current[7] = el)} className="mb-8">
                <div className="">
                  <hr className="border-2 border-t border-[#2BB361] my-6" />

                  <div className="xl:flex lg:flex xl:space-x-9 lg:space-x-9 py-10">
                    <div className="xl:flex lg:flex flex-col">
                      <h2 className="xl:text-3xl lg:text-3xl text-2xl font-bold mb-4 font-rajdhani">
                        Types of Business Entities for Company Registration in
                        Singapore
                      </h2>
                      <a href="/contact" className="bg-gradient-to-r from-[#5ab1ea] to-[#26B351] hover:text-black border hover:border-black hover:bg-gradient-to-r hover:from-[#fafbfc] hover:to-[#ffffff] py-1.5  px-5 w-44 text-2xl font-semibold font-inter text-white rounded-xl mt-2">
                        Contact Us
                      </a>
                    </div>
                    <img
                      src="/Company-Registration-in-Singapore.png"
                      className="xl:h-60 lg:h-60 mt-4 xl:mt-0 lg:mt-0"
                    />
                  </div>

                  <p className="text-gray-700 mt-2 font-inter">
                    When registering a business in Singapore, it is essential to
                    choose the right business entity, as each type has distinct
                    legal and tax implications. The most common business
                    structures include:
                  </p>
                  <div className="max-w-4xl 2xl:max-w-full 2xl:px-40 mx-auto mt-5 mb-10 md:px-5 xl:px-0 lg:px-0">
                    <p className="text-gray-700 mt-2 font-inter">
                      When registering a business in Singapore, it is essential
                      to choose the right business entity, as each type has
                      distinct legal and tax implications. The most common
                      business structures include:
                    </p>

                    <ul className="text-gray-700 mt-4 list-disc list-inside">
                      <li className="font-inter">
                        <span className="text-green-600 font-semibold">
                          Private Limited Company (Pte Ltd):
                        </span>
                        A Pte Ltd company offers limited liability protection to
                        its shareholders and is the most popular business
                        structure in Singapore due to its credibility and tax
                        benefits.
                      </li>
                      <li>
                        <span className="text-green-600 font-semibold">
                          Sole Proprietorship:
                        </span>
                        A Sole Proprietorship is a simple and cost-effective
                        business structure where an individual owns and manages
                        the business. However, the owner is personally liable
                        for all debts.
                      </li>
                      <li>
                        <span className="text-green-600 font-semibold font-inter">
                          Limited Liability Partnership (LLP):
                        </span>
                        An LLP combines the flexibility of a partnership with
                        the limited liability of a company. It is suitable for
                        professional services firms.
                      </li>
                      <li>
                        <span className="text-green-600 font-semibold font-inter">
                          Branch Office:
                        </span>
                        A branch office is an extension of a foreign company in
                        Singapore. It is not a separate legal entity, meaning
                        the parent company assumes full responsibility for its
                        liabilities and operations.
                      </li>
                      <li>
                        <span className="text-green-600 font-semibold font-inter">
                          Representative Office:
                        </span>
                        A Representative Office is a temporary setup for foreign
                        companies exploring business opportunities in Singapore.
                        It cannot engage in commercial activities.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </>
          </div>
        </div>

<div className="xl:px-14 lg:px-14 xl:py-20 lg:py-20"> 
        <div className="flex flex-col  bg-gradient-to-tr from-[#c2f177]  via-[#3ec6eb]  to-[#baed71] p-6 rounded-lg xl:flex-row  items-center">
  {/* Contact Form on top for mobile, left for desktop */}
  <div className="w-full xl:w-1/2">
    <Servicesform />
  </div>

  {/* Image below the form on mobile, right side on desktop */}
  <img
    src="/Talk-to-Our-Experts-singapore.png"
    className="w-full 2xl:w-[900px]  xl:w-2/3 xl:h-1/2 mt-10 xl:mt-0  xl:px-6 lg:px-10 rounded-2xl "
    alt="Talk to Our Experts"
  />
</div></div>

        <div className="flex flex-col md:flex-row items-start gap-8 px-14 p-8 mt-20">
          <div className="w-full md:w-1/2 space-y-4 -mt-10">
            <h2 className="text-4xl font-bold text-center mb-8 font-rajdhani">
              <span className="text-[#1C8F42]">F</span>
              <span className="text-[#23A34E]">A</span>
              <span className="text-[#26B351]">Q</span>
            </h2>

            {faqItems.map((faq, index) => (
              <div key={index} className=" text-black rounded-lg shadow-md">
                <div
                  className="p-4 flex  bg-gradient-to-r from-[#8ac3e8] to-[#70f899] justify-between items-center cursor-pointer "
                  onClick={() => toggleFAQ(index)}
                >
                  <span className="text-lg font-medium">{faq.question}</span>
                  {activeIndex === index ? (
                    <FaMinus className="text-gray-900 text-xl" />
                  ) : (
                    <FaPlus className="text-white text-xl" />
                  )}
                </div>
                {activeIndex === index && (
                  <div className="p-4 text-black border-t border-gray-700 font-arimo">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="relative h-[400px] w-full md:w-1/2 flex justify-center mt-10">
            <img
              src="/Faq.png"
              alt="Team Discussion"
              className="rounded-lg shadow-lg w-full max-w-md"
            />
          </div>
        </div>

        <div className="container xl:mt-12 xl:py-10 lg:py-10 px-4 sm:px-6 md:px-10">
          <h2 className="text-center text-black text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-rajdhani mb-8">
            Success Stories from <span className="text-[#26B351]">Our</span>{" "}
            Satisfied Customers
          </h2>

         
          <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between py-8 px-2 sm:px-6 md:px-10 lg:px-14 space-y-8 lg:space-y-0">
          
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

             
              <div className="absolute right-0 top-[40%] transform -translate-y-1/2 hidden sm:block">
                <img
                  src="/testimonial1.png"
                  className="w-14 sm:w-16 md:w-20 h-auto"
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

                   
                    <h3 className="text-md sm:text-lg font-bold text-black font-rajdhani">
                      {Singapore.title}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm mt-2 leading-relaxed font-inter">
                      {Singapore.description}
                    </p>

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

        <div className="px-4 sm:px-6 md:px-10 py-6  sm:mt-10">
          <div className="bg-gradient-to-bl from-[#26B351] to-[#1983C6] py-8 sm:py-10 text-center rounded-2xl space-y-4">
            <p className="text-white text-xl sm:text-2xl font-semibold font-rajdhani leading-relaxed px-4 sm:px-8 md:px-16">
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

export default Singapore;

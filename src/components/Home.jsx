import React, { useState, useEffect, useRef } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import Experiencecounter from "@/components/Experiencecounter";
import { ArrowUpRight } from "lucide-react";
import { FaLessThan, FaGreaterThan } from "react-icons/fa";
import Servicesform from "@/components/Servicesform";
import { FaPlus, FaMinus, FaPlay } from "react-icons/fa";

const newsContent = {
  Dubai: (
    <div className="space-y-4 xl:flex lg:flex xl:space-x-10 xl:space-y-0 lg:space-y-0 lg:space-x-10">
      <div
        data-aos="fade-up"
        className="bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] xl:p-10 lg:p-10 p-4 space-y-6 rounded-lg xl:w-[900px] lg:w-[900px]"
      >
        <h1 className="w-12 px-2 py-2 text-2xl text-white bg-[#60bff9] rounded-full xl:w-12 lg:w-12">
          🤝
        </h1>
        <p className="text-xl font-semibold xl:text-3xl lg:text-3xl font-inter">
          Why is UAE Great for European Investors and Start-Ups?
        </p>
        <div className="font-inter">
          <a href="/why-uae-great-for-european-investors-and-start-ups">
            <button className="flex items-center text-blue-600 hover:text-[#25B452] font-medium">
              Learn More <ArrowUpRight className="w-4 h-4 ml-1" />
            </button>
            <img
              src="/Why-UAE.png"
              alt="why set up uae company registration"
              className="top-0 left-0 xl:pt-6 lg:pt-6 pt-4 object-cover w-full transition-transform duration-500 group-hover:scale-110"
            />{" "}
          </a>
        </div>
      </div>

      <div className="flex-col xl:space-y-10 lg:space-y-10 space-y-4 xl:flex lg:flex">
        <div
          data-aos="fade-up"
          className="bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] xl:flex xl:p-10 lg:flex lg:p-10 p-3 space-x-6 rounded-lg"
        >
          <img
            src="/UAE-Companies-Law.png"
            alt=" uae companies law and regulations "
            className="xl:w-40 xl:h-44 lg:w-40 lg:h-44"
          />
          <div className="flex flex-col mt-4 space-y-2 xl:space-y-6 lg:space-y-6 xl:mt-0 lg:mt-0">
            <p className="text-xl font-semibold xl:text-2xl lg:text-2xl font-inter">
              The New UAE Companies Law: What You Need to Know
            </p>
            <div className="font-inter">
              <a href="/uae-companies-law">
                <button className="flex items-center text-blue-600 hover:text-[#25B452] font-medium">
                  Learn More <ArrowUpRight className="w-4 h-4 ml-1" />
                </button>
              </a>
            </div>
          </div>
        </div>
        <div
          data-aos="fade-up"
          className="bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] xl:flex xl:p-10 lg:flex lg:p-10 p-3 space-x-6 rounded-lg"
        >
          <img
            src="/Company-In-UAE.png"
            alt=" uae companies law and regulations "
            className="xl:w-40 lg:w-40"
          />
          <div className="flex flex-col mt-4 space-y-2 xl:space-y-6 lg:space-y-6 xl:mt-0 lg:mt-0">
            <p className="text-xl font-semibold xl:text-2xl lg:text-2xl font-inter">
              Types of Company in the UAE
            </p>
            <div className="font-inter">
              <a href="types-of-company-uae">
                <button className="flex items-center text-blue-600 hover:text-[#25B452] font-medium">
                  Learn More <ArrowUpRight className="w-4 h-4 ml-1" />
                </button>
              </a>
            </div>
          </div>
        </div>
        {/* <div
          data-aos="fade-up"
          className="bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] xl:flex xl:p-10 lg:flex lg:p-10 p-3 space-x-6 rounded-lg"
        >
          <img
            src="/dubai-business.jpg"
            alt=" uae companies law and regulations "
            className="xl:w-40 lg:w-40"
          />
          <div className="flex flex-col mt-4 space-y-2 xl:space-y-6 lg:space-y-6 xl:mt-0 lg:mt-0">
            <p className="text-xl font-semibold xl:text-2xl lg:text-2xl font-inter">
              Starting a Business in Dubai
            </p>
            <div className="font-inter">
              <a href="Starting-a-Business-in-Dubai">
                <button className="flex items-center text-blue-600 hover:text-[#25B452] font-medium">
                  Learn More <ArrowUpRight className="w-4 h-4 ml-1" />
                </button>
              </a>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  ),
  USA: (
    // <div>
    //   <div className="flex flex-col  grid-cols-2 xl:flex xl:flex-row">
    //     <div
    //       data-aos="fade-up"
    //       className="bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] xl:p-10 lg:p-10 p-4 space-y-6 rounded-lg xl:w-[900px] lg:w-[900px]"
    //     >
    //       <h1 className="w-12 px-2 py-2 text-2xl text-white bg-[#60bff9] rounded-full xl:w-12 lg:w-12">
    //         🤝
    //       </h1>
    //       <p className="text-xl font-semibold xl:text-3xl lg:text-3xl font-inter">
    //         Exploring Business Opportunities in the USA
    //       </p>
    //       <div className="font-inter">
    //         <a href="/business-oportunities-in-usa">
    //           <button className="flex items-center text-blue-600 hover:text-[#25B452] font-medium">
    //             Learn More <ArrowUpRight className="w-4 h-4 ml-1" />
    //           </button>
    //           <img
    //             src="/Why-UAE.png"
    //             alt="why set up uae company registration"
    //             className="top-0 left-0 xl:pt-6 lg:pt-6 pt-4 object-cover w-full transition-transform duration-500 group-hover:scale-110"
    //           />{" "}
    //         </a>
    //       </div>
    //     </div>

    //   </div>
    //   <div
    //       data-aos="fade-up"
    //       className="bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] xl:flex xl:p-10 lg:flex lg:p-10 p-3 space-x-6 rounded-lg"
    //     >
    //       <img
    //         src="/dubai-business.jpg"
    //         alt=" uae companies law and regulations "
    //         className="xl:w-40 lg:w-40"
    //       />
    //       <div className="flex flex-col mt-4 space-y-2 xl:space-y-6 lg:space-y-6 xl:mt-0 lg:mt-0">
    //         <p className="text-xl font-semibold xl:text-2xl lg:text-2xl font-inter">
    //           Starting a Business in Dubai
    //         </p>
    //         <div className="font-inter">
    //           <a href="Starting-a-Business-in-Dubai">
    //             <button className="flex items-center text-blue-600 hover:text-[#25B452] font-medium">
    //               Learn More <ArrowUpRight className="w-4 h-4 ml-1" />
    //             </button>
    //           </a>
    //         </div>
    //       </div>
    //     </div>
    // </div>
    <div className="space-y-4 xl:flex lg:flex xl:space-x-10 xl:space-y-0 lg:space-y-0 lg:space-x-10">
      <div
        data-aos="fade-up"
        className="bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] xl:p-10 lg:p-10 p-4 space-y-6 rounded-lg xl:w-[900px] lg:w-[900px]"
      >
        <h1 className="w-12 px-2 py-2 text-2xl text-white bg-[#60bff9] rounded-full xl:w-12 lg:w-12">
          🤝
        </h1>
        <p className="text-xl font-semibold xl:text-3xl lg:text-3xl font-inter">
          Exploring Business Opportunities in the USA
        </p>
        <div className="font-inter">
          <a href="/business-oportunities-in-usa">
            <button className="flex items-center text-blue-600 hover:text-[#25B452] font-medium">
              Learn More <ArrowUpRight className="w-4 h-4 ml-1" />
            </button>
            <img
              src="/business-usa-uae.jpg"
              alt="why set up uae company registration"
              className="top-0 left-0 xl:pt-6 lg:pt-6 pt-4 object-cover w-full transition-transform duration-500 group-hover:scale-110"
            />{" "}
          </a>
        </div>
      </div>

      <div className="flex-col xl:space-y-10 lg:space-y-10 space-y-4 xl:flex lg:flex">
        <div
          data-aos="fade-up"
          className="bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] xl:flex xl:p-10 lg:flex lg:p-10 p-3 space-x-6 rounded-lg"
        >
          <img
            src="/usa-business.jpg"
            alt=" uae companies law and regulations "
            className="xl:w-40 xl:h-44 lg:w-40 lg:h-44"
          />
          <div className="flex flex-col mt-4 space-y-2 xl:space-y-6 lg:space-y-6 xl:mt-0 lg:mt-0">
            <p className="text-xl font-semibold xl:text-2xl lg:text-2xl font-inter">
              Corporate Governance in the UAE, USA, and UK
            </p>
            <div className="font-inter">
              <a href="/Corporate-Governance-in-the-UAE-USA-and-UK">
                <button className="flex items-center text-blue-600 hover:text-[#25B452] font-medium">
                  Learn More <ArrowUpRight className="w-4 h-4 ml-1" />
                </button>
              </a>
            </div>
          </div>
        </div>
        {/* <div
        data-aos="fade-up"
        className="bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] xl:flex xl:p-10 lg:flex lg:p-10 p-3 space-x-6 rounded-lg"
      >
        <img
          src="/Company-In-UAE.png"
          alt=" uae companies law and regulations "
          className="xl:w-40 lg:w-40"
        />
        <div className="flex flex-col mt-4 space-y-2 xl:space-y-6 lg:space-y-6 xl:mt-0 lg:mt-0">
          <p className="text-xl font-semibold xl:text-2xl lg:text-2xl font-inter">
            Types of Company in the UAE
          </p>
          <div className="font-inter">
            <a href="types-of-company-uae">
              <button className="flex items-center text-blue-600 hover:text-[#25B452] font-medium">
                Learn More <ArrowUpRight className="w-4 h-4 ml-1" />
              </button>
            </a>
          </div>
        </div>
      </div>
      <div
        data-aos="fade-up"
        className="bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] xl:flex xl:p-10 lg:flex lg:p-10 p-3 space-x-6 rounded-lg"
      >
        <img
          src="/dubai-business.jpg"
          alt=" uae companies law and regulations "
          className="xl:w-40 lg:w-40"
        />
        <div className="flex flex-col mt-4 space-y-2 xl:space-y-6 lg:space-y-6 xl:mt-0 lg:mt-0">
          <p className="text-xl font-semibold xl:text-2xl lg:text-2xl font-inter">
            Starting a Business in Dubai
          </p>
          <div className="font-inter">
            <a href="Starting-a-Business-in-Dubai">
              <button className="flex items-center text-blue-600 hover:text-[#25B452] font-medium">
                Learn More <ArrowUpRight className="w-4 h-4 ml-1" />
              </button>
            </a>
          </div>
        </div>
      </div> */}
      </div>
    </div>
  ),
  UK: <div></div>,
  Singapore: <div></div>,
  "Hong Kong": <div></div>,
};
const HomePage = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCountry, setSelectedCountry] = useState("Dubai");
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const sliderRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const handleFaqClick = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const goNext = () => {
    sliderRef.current.slickNext();
  };

  const goPrev = () => {
    sliderRef.current.slickPrev();
  };

  const businessSetups = [
    {
      location: "USA",
      image: "/benefits_img_1.jpg",
      description:
        "Seamlessly register your company and access expert compliance and banking support.",
      link: "/united-states-america",
    },
    {
      location: "UK",
      image: "/Business-uk.png",
      description:
        "Effortless company formation with ongoing business documentation and legal assistance.",
      link: "/united_kingdom_services",
    },
    {
      location: "Singapore",
      image: "/Business-Singapore.png",
      description:
        "Hassle-free incorporation with tailored solutions for licensing and corporate banking.",
      link: "/singapore",
    },
    {
      location: "Dubai",
      image: "/benefits_img_1.jpg",
      description:
        "Comprehensive setup services, from trade licensing to visa processing for smooth operations.",
      link: "/united-arab-emirates",
    },
    {
      location: "Hong Kong",
      image: "/Business-uk.png",
      description:
        "Fast and efficient business registration with full compliance and banking support.",
      link: "/hongkong_services",
    },
  ];

  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const words = [
    "Dubai",
    "United States of America",
    "United Kingdom",
    "Singapore",
    "Hong Kong",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [words.length]);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      offset: 150,
      once: false,
    });
  }, []);
  const countryFlags = {
    Dubai: "/FlagUAE.png  ",
    USA: "/FlagUSA.png",
    UK: "/FlagUK.png",
    Singapore: "/FlagSingapore.png",
    "Hong Kong": "/Flagkong.png",
  };

  const settings = {
    dots: false,
    infinite: true,
    speed: 5000,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0, // Enables continuous scrolling
    cssEase: "linear", // Ensures smooth, continuous scrolling
    pauseOnHover: false, // Disables pauses on hover
    arrows: false, // Disables manual navigation
    swipe: false, // Disables swipe interactions
    draggable: false, // Disables drag interactions
    responsive: [
      {
        breakpoint: 1536, // 2xl
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 1280, // xl
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 1200, // lg
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768, // md
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640, // sm
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const boxContent = [
    { image: "/Rbktech.png" },
    { image: "/quick-tax-logo.png" },
    { image: "/rbk-pay-logo.jpg" },
    { image: "/EXIM-Main.png" },
    { image: "/VISA_WORLD_NEW.png" },
    { image: "/eduriseabroad.png" },
  ];

  const faqItems = [
    {
      question: "What services do you offer as a business consultancy?",
      answerHeading:
        "We provide end-to-end business consultancy services, including:",
      answer: [
        "Business setup and incorporation in the UAE, UK, US, HK and Singapore.",
        "Market research and feasibility studies.",
        "Legal and regulatory compliance assistance.",
        "Tax advisory and financial planning.",
        "Company licensing and registration.",
        "Corporate structuring and strategy development.",
        "Ongoing business support and growth consulting.",
      ],
    },
    {
      question: "Which countries do you operate in?",
      answer: [
        "We specialize in helping businesses establish and grow in the UAE, UK, US, HK and Singapore. Our expertise covers local regulations, market trends, and business practices in these regions",
      ],
    },
    {
      question:
        "How can your consultancy help me set up a business in the UAE?",
      answerHeading:
        "Our team will guide you through every step of the process, including:",
      answer: [
        "Choosing the right business structure (Free Zone, Mainland, or Offshore).",
        "Securing the necessary licenses and permits.",
        "Assisting with visa processing and immigration requirements.",
        "Providing local sponsorship solutions (if required).",
        "Offering post-setup support for seamless operations.",
      ],
    },
    {
      question: "What are the benefits of setting up a business in Singapore?",
      answerHeading: "Singapore is a global business hub known for its:",
      answer: [
        "Strategic location in Asia.",
        "Business-friendly tax policies.",
        "Strong legal and regulatory framework.",
        "Access to international markets.",
        "We help you navigate the incorporation process, secure licenses, and ensure compliance with local laws.",
      ],
    },
    {
      question: "Do you assist with tax planning and compliance?",
      answerHeading:
        "Yes, we offer comprehensive tax advisory services to help you:",
      answer: [
        "Understand local tax regulations in the UAE, UK, US, HK and Singapore.",
        "Optimize your tax structure for maximum efficiency.",
        "Ensure compliance with VAT, corporate tax, and other obligations.",
      ],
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

  const settings2 = {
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
      <div className="relative flex flex-col py-12 md:flex-row xl:mt-16 lg:mt-16 xl:px-14 lg:px-14 md:px-5">
        <div className="relative px-2 pt-12 text-center md:text-left xl:w-2/3 lg:w-2/3">
          <h1
            data-aos="fade-up"
            className="text-3xl font-bold text-black xl:text-6xl lg:text-6xl font-rajdhani "
          >
            Setup Your Business in Top International Markets
            <br />
            <p className="mt-2 text-xl xl:text-4xl lg:text-4xl md:text-2xl font-inter text-slate-900">
              {" "}
              <strong className="text-[#2cae53] font-semibold ">
                Start{" "}
              </strong>{" "}
              your business journey in
            </p>
            <span className="text-[#378fca] xl:text-[47px] lg:text-[47px]  bg-white  relative inline-block h-[1.5em] overflow-hidden align-bottom">
              <div
                className="transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateY(-${currentWordIndex * 1.5}em)`,
                }}
              >
                {words.map((word, index) => (
                  <div
                    key={index}
                    className="h-[1.5em] leading-[1.5em] xl:text-left lg:text-left"
                  >
                    {word}
                  </div>
                ))}
              </div>
            </span>
          </h1>
          <div className="flex justify-center xl:justify-start md:justify-start lg:justify-start ">
            <div
              className="bg-gradient-to-r from-[#5ab1ea]  to-[#26B351] hover:text-black border hover:border-black hover:bg-gradient-to-r hover:from-[#fafbfc] hover:to-[#ffffff] py-2  px-4  text-2xl font-semibold font-inter text-white rounded-full mt-2 animate__animated animate__zoomIn animate__infinite"
              style={{ animationDuration: "3s" }}
            >
              <a href="/contact"> Book Free Consultation </a>
            </div>{" "}
          </div>
        </div>

        <div data-aos="fade-down" className="flex justify-end mt-10 md:w-2/3">
          <img
            src="/banner.png"
            alt="homepage"
            className="xl:w-[480px] lg:w-[480px] h-auto object-cover"
          />
        </div>
      </div>

      <div className="bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] mt-3">
        <div className="px-4 py-10 text-black xl:flex lg:flex bg-darkblue xl:min-h-screen lg:min-h-screen xl:px-10 lg:px-10 xl:py-20 lg:py-20 xl:space-x-6 lg:space-x-6">
          <div
            data-aos="fade-up"
            className="mb-10 xl:max-w-3xl lg:max-w-3xl xl:mb-16 lg:mb-16 xl:mt-20 lg:mt-20"
          >
            <h1 className="mb-2 text-2xl font-bold font-arimo ">
              Work <strong className="text-blue-500">Process</strong>{" "}
            </h1>
            <h1 className="mb-4 text-2xl font-bold xl:text-5xl lg:text-5xl font-rajdhani">
              We Helping You Reach Your Innovative Business Services
            </h1>
            <p className="mb-6 xl:text-lg lg:text-lg font-inter">
              We streamline business setup with expert support, ensuring a
              smooth process from registration to compliance.
            </p>
            <a
              href="/about"
              className=" bg-gradient-to-r from-[#5ab1ea] text-white font-inter to-[#26B351]  hover:text-black font-semibold py-2 px-6 rounded-full shadow-md"
            >
              Read More +
            </a>
          </div>
          <div
            data-aos="fade-up"
            className="grid-cols-2 gap-8 space-y-5 xl:grid lg:grid md:grid xl:space-y-0 md:space-y-0 lg:space-y-0"
          >
            {businessSetups.map((item, index) => (
              <div
                key={index}
                className="relative bg-[#F7F4F4]  p-8 rounded-2xl shadow-md overflow-hidden cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className={`absolute opacity-40 inset-0 w-full h-full bg-cover bg-center transition-all duration-500 transform ${
                    hoveredIndex === index
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-full"
                  }`}
                  style={{ backgroundImage: `url(${item.image})` }}
                ></div>
                <div className="relative z-10">
                  <h1 className="text-xl font-semibold mb-2 text-[#378fca] font-parkinsans">
                    Business Setup in {item.location}
                  </h1>
                  <p className="text-black hover:text-black font-inter">
                    {item.description}
                  </p>
                  <a
                    href={item.link}
                    className="inline-block mt-4 text-blue-400 hover:underline hover:text-black hover:font-bold"
                  >
                    Read More →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="px-4 xl:px-10 lg:px-10">
          <div className="space-y-10 xl:flex lg:flex xl:space-x-8 xl:space-y-0 lg:space-y-0 lg:space-x-8">
            <img
              data-aos="fade-right"
              src="img-about.png"
              alt="why set up business internationally"
            />
            <div data-aos="fade-up" className="space-y-4 font-inter">
              <h1
                data-aos="fade-down"
                className="text-xl xl:text-2xl lg:text-2xl font-inter font-blod"
              >
                Why Set Up Your Business{" "}
                <strong className="text-blue-500">Internationally? </strong>
              </h1>
              <p className="text-2xl font-bold font-rajdhani xl:text-3xl lg:text-3xl ">
                Looking To Register Your Business Abroad?
              </p>
              <p>
                According to a report by the World Bank, businesses that engage
                in international registration experience an average growth rate
                of 30% more than those confined solely to domestic markets.
              </p>{" "}
              <p>
                Additionally, a study conducted by the International Chamber of
                Commerce revealed that businesses with an international presence
                are 50% more likely to attract foreign investment and secure
                funding from global financial institutions.
              </p>
              <p
                data-aos="fade-down"
                className="text-xl font-semibold text-black font-rajdhani"
              >
                {" "}
                <strong className="text-[#26B351]"> Mission </strong> Success
              </p>
              <div className="bg-[#26B351] h-2 text-end text-black font-mono">
                <p data-aos="fade-right"> 100% </p>
              </div>
              <p
                data-aos="fade-up"
                className="text-xl font-semibold text-black font-rajdhani"
              >
                {" "}
                <strong className="text-[#5ab1ea]"> Vision </strong> Complete
              </p>
              <div className="bg-[#5ab1ea] h-2 text-end text-black font-mono ">
                <p> 100% </p>
              </div>
              <button
                onClick={() => (window.location.href = "/about")}
                className="bg-gradient-to-r from-[#5ab1ea] text-white font-inter to-[#26B351] hover:text-black py-2 px-4 rounded-xl"
              >
                About More
              </button>
            </div>
          </div>
        </div>

        <div className="xl:mt-24 lg:mt-24 mt-14">
          <Experiencecounter />
        </div>
        <div className="px-4 py-4 xl:px-14 xl:py-16 lg:px-14 lg:py-16">
          <div className="">
            <div
              data-aos="fade-up"
              className="flex justify-center px-2 pt-5 space-x-4  font-bold text-center text-black font-rajdhani xl:pb-5 lg:pb-5 xl:text-6xl lg:text-6xl text-3xl "
            >
              <h1> Our </h1> <p className="text-blue-500"> Client</p>
            </div>

            <div className="px-4 mt-4 xl:mt-8 lg:mt-8 xl:px-10 lg:px-10">
              <Slider {...settings}>
                {boxContent.map((content, index) => (
                  <div key={index} className="px-2">
                    <div className="flex mb-5 space-x-10 transition-transform duration-300 transform hover:scale-105 xl:mb-20 lg:mb-20">
                      <img
                        src={content.image}
                        alt=""
                        className="mt-6"
                        style={{
                          width: "60%",
                          aspectRatio: "3 / 2",
                          objectFit: "contain",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>
      </div>

      <div className=" px-4 xl:mt-12 xl:py-10 lg:py-10 md:px-10 py-10">
        <h2
          data-aos="fade-up"
          className="xl:mb-16 lg:mb-16 mb-6 text-3xl font-bold text-center text-black xl:text-6xl lg:text-6xl font-rajdhani"
        >
          Our <span className="text-[#26B351]"> Satisfied </span> Customers
        </h2>
        <div className="xl:flex lg:flex xl:px-6 lg:px-6 xl:space-x-6 lg:space-x-6 space-y-10 xl:space-y-0 lg:space-y-0">
          <div data-aos="fade-up">
            <img
              src="/Satisfied-Customers.png"
              className="xl:h-[340px] lg:h-[340px]  xl:rounded-full lg:rounded-full relative "
              alt="Foreground Image"
            />
          </div>

          <div
            data-aos="fade-down"
            className="xl:flex xl:space-x-9 lg:space-x-9"
          >
            <button
              onClick={goPrev}
              className="transition-transform hidden xl:block lg:block transform hover:scale-110 text-2xl text-[#378FCA]  hover:text-[#26B351]"
            >
              <FaLessThan />
            </button>

            <div className=" lg:w-[650px] xl:w-[650px] ">
              <Slider ref={sliderRef} {...settings2}>
                {Singapores.map((Singapore, index) => (
                  <div
                    key={index}
                    className="xl:flex lg:flex flex-col items-center  lg:text-left  xl:text-left  bg-gradient-to-bl from-[#ddedf3] to-[#ffffff] border border-gray-400 rounded-xl p-4 w-full shadow-sm "
                  >
                    <div className="mb-4">
                      <img
                        src={Singapore.image}
                        alt="Client"
                        className="object-cover w-16 h-16 border rounded-full shadow-md sm:w-20 md:w-24 sm:h-20 md:h-24 border-slate-300"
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

            <button
              onClick={goNext}
              className="transition-transform hidden xl:block lg:block transform hover:scale-110 text-2xl text-[#378FCA] hover:text-[#26B351]"
            >
              <FaGreaterThan />
            </button>
          </div>
        </div>
      </div>

      <div className="xl:py-10 lg:py-10">
        <div className="px-4 space-y-2 xl:space-y-4 lg:space-y-4 xl:px-10 lg:px-10">
          <h1
            data-aos="fade-up"
            className="text-xl font-semibold xl:text-2xl lg:text-2xl font-inter"
          >
            News <strong className="text-blue-500">blogs</strong>
          </h1>
          <h2
            data-aos="fade-down"
            className="text-2xl font-bold xl:text-5xl lg:text-5xl font-rajdhani"
          >
            Our Latest Trending <br /> Blogs & News
          </h2>

          <div
            data-aos="flip-up"
            className="grid justify-start grid-cols-2 gap-4 py-4 sm:flex xl:space-x-4"
          >
            {Object.keys(newsContent).map((country) => (
              <button
                key={country}
                className={`px-3 py-2 w-32 xl:w-36 text-xs sm:text-[10px] xl:px-4 xl:py-1 flex items-center justify-center sm:justify-start space-x-2 rounded-lg font-medium transition-all duration-200 ${
                  selectedCountry === country
                    ? "bg-blue-500 text-white"
                    : "bg-[#d5efdc] shadow shadow-[#D5EEFE] text-gray-700 hover:bg-[#82caf7]"
                }`}
                onClick={() => setSelectedCountry(country)}
              >
                <img
                  src={countryFlags[country]}
                  // alt={country}
                  alt="business registration"
                  className="w-5 h-5 xl:w-6 xl:h-6"
                />
                <span className=" text-[14px]   font-medium xl:font-medium xl:inline">
                  {country}
                </span>
              </button>
            ))}
          </div>

          {newsContent[selectedCountry]}
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-start gap-8 xl:px-14 lg:px-14 px-4 p-8 xl:mt-14 lg:mt-14 mt-8">
        <div className="w-full  space-y-4 -mt-10">
          {/* <img src="/frequently-asked-question.png" className="w-40"/> */}
          <h1 className="xl:text-5xl lg:text-5xl text-2xl font-bold  font-rajdhani py-4">
            {" "}
            <strong className="text-blue-500"> F </strong> A Q'S
          </h1>
          {faqItems.map((faq, index) => (
            <div key={index} className=" text-black rounded-lg shadow-md">
              <div
                className="p-4 flex  bg-gradient-to-r from-[#8ac3e8] to-[#70f899] justify-between items-center cursor-pointer rounded-md "
                onClick={() => toggleFAQ(index)}
              >
                <span className="text-lg font-medium font-inter">
                  {faq.question}
                </span>
                {activeIndex === index ? (
                  <FaMinus className="text-gray-900 text-xl" />
                ) : (
                  <FaPlus className="text-white text-xl" />
                )}
              </div>

              {activeIndex === index && (
                <ul className="list-disc list-inside font-inter  text-gray-700 xl:px-10 lg:px-10 px-1 py-3">
                  <h className="py-2 font-semibold  text-gray-800">
                    {faq.answerHeading}
                  </h>
                  {faq.answer.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className=" xl:px-16 lg:px-16  xl:py-20 lg:py-20 py-6 px-4">
        <div className="xl:flex  xl:space-x-24 lg:flex md:flex 2xl:justify-between lg:space-x-24 bg-gradient-to-tr from-[#c2f177]  via-[#3ec6eb]  to-[#baed71] rounded-lg">
          {/* Image below the form on mobile, right side on desktop */}
          <img
            src="/Free-Consultation.png"
            className="rounded-tl-lg rounded-bl-lg 2xl:w-[800px]   xl:w-[620px]  lg:w-[620px]  md:w-[400px]"
            alt="Talk to Our Experts"
          />

          {/* Contact Form on top for mobile, left for desktop */}
          <div className="w-full   xl:w-1/2 p-4 xl:p-0 lg:px-0">
            <Servicesform />
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;

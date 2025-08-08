import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const newsContent = {
  Dubai: (
    <div className="flex flex-col gap-6 xl:flex-row lg:flex-row">
      <div
        data-aos="fade-up"
        className="bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] xl:p-10 lg:p-10 p-4 space-y-6 rounded-lg w-full max-w-[600px]"
      >
        <p className="text-xl font-semibold xl:text-3xl lg:text-3xl font-arimo">
          Why is UAE Great for European Investors and Start-Ups?
        </p>
        <div className="font-inter">
          <a href="/why-uae-great-for-european-investors-and-start-ups">
            <button className="flex items-center text-blue-600 hover:text-[#25B452] font-medium">
              Learn More <ArrowUpRight className="w-4 h-4 ml-1" />
            </button>
          </a>
        </div>
        <img
          src="/Why-UAE.png"
          alt="why set up uae company registration"
          className="top-0 left-0 object-cover w-full transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="flex flex-col gap-6 w-full max-w-[600px]">
        {/* Box 2 */}
        <div
          data-aos="fade-up"
          className="bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] flex p-4 xl:p-8 lg:p-8 space-x-6 rounded-lg"
        >
          <img
            src="/UAE-Companies-Law.png"
            alt=" uae companies law and regulations "
            className="object-cover w-32 h-36"
          />
          <div className="flex flex-col justify-center space-y-2">
            <p className="text-xl font-semibold xl:text-2xl font-arimo">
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
          data-aos="fade-down"
          className="bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] flex p-4 xl:p-8 lg:p-8 space-x-6 rounded-lg"
        >
          <img
            src="/Company-In-UAE.png"
            alt=" uae companies law and regulations "
            className="object-cover w-32 h-36"
          />
          <div className="flex flex-col justify-center space-y-2">
            <p className="text-xl font-semibold xl:text-2xl font-arimo">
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
    <div>
      <div className="space-y-4 xl:flex lg:flex xl:space-x-6 xl:space-y-0 lg:space-y-0 lg:space-x-10">
        <div
          data-aos="fade-up"
          className="bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] xl:p-10 lg:p-10 p-4 space-y-6 rounded-lg xl:w-[750px] lg:w-[900px]"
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
    </div>
  ),

  UK: <div></div>,
  Singapore: <div></div>,
  "Hong Kong": <div></div>,
};

const Blog = () => {
  const [selectedCountry, setSelectedCountry] = useState("Dubai");
  const countryFlags = {
    Dubai: "/FlagUAE.png",
    USA: "/FlagUSA.png",
    UK: "/FlagUK.png",
    Singapore: "/FlagSingapore.png",
    "Hong Kong": "/Flagkong.png",
  };

  return (
    <>
      <div className="relative bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] mt-14">
        <div className="xl:relative z-10  px-6 xl:pt-36 lg:pt-36 py-14 ">
          <div className="xl:flex xl:justify-between xl:px-10 lg:flex lg:justify-between space-y-6 xl:space-y-0 lg:space-y-0 lg:px-10 px-4">
            <div className="">
              <h1 className="mb-4 xl:text-5xl lg:text-5xl font-rajdhani text-3xl font-bold text-gray-900 sm:text-6xl">
                Our Blog Updates
              </h1>

              <p className="mb-6 text-lg font-inter text-gray-700 sm:text-xl">
                Find out what is new in the world of business.
              </p>

              <a
                href="/contact"
                className="bg-[#1982C5] hover:bg-[#26B351] text-white font-bold px-6 py-3 rounded-md w-fit"
              >
                Book A Free Consultation
              </a>

              <div className="mt-6 text-sm text-gray-700">
                <span className="font-bold text-gray-900">Home</span>
                <span className="mx-1">»</span>
                <span className="text-green-600">Blogs</span>
              </div>
            </div>
            <div className="">
              <img
                src="/uk-business.png"
                alt="People"
                className="object-contain xl:max-w-md lg:max-w-md"
              />
            </div>{" "}
          </div>
        </div>
      </div>

      <div className="py-10">
        <div className="px-4 space-y-6 xl:px-10 lg:px-10">
          <h1
            data-aos="fade-up"
            className="text-xl font-semibold text-center xl:text-2xl lg:text-2xl font-inter"
          >
            News <strong className="text-blue-500">blogs</strong>
          </h1>

          <h2
            data-aos="fade-down"
            className="text-2xl font-bold text-center xl:text-5xl lg:text-5xl font-rajdhani"
          >
            Our Latest Trending Blogs & News
          </h2>

          <div className="flex flex-col gap-6 xl:flex-row lg:flex-row">
            <div
              data-aos="flip-up"
              className="flex flex-wrap justify-center w-full gap-3 sm:flex-col sm:space-y-4 xl:w-auto lg:w-auto sm:justify-start"
            >
              {Object.keys(newsContent).map((country) => (
                <button
                  key={country}
                  className={`px-3 py-2 w-full sm:w-44 text-xs xl:px-4 xl:py-2 flex items-center justify-start space-x-2 rounded-lg font-medium transition-all duration-200 ${
                    selectedCountry === country
                      ? "bg-blue-500 text-white"
                      : "bg-[#d5efdc] shadow shadow-[#D5EEFE] text-gray-700 hover:bg-[#82caf7]"
                  }`}
                  onClick={() => setSelectedCountry(country)}
                >
                  <img
                    src={countryFlags[country]}
                    alt={country}
                    className="w-5 h-5 xl:w-6 xl:h-6"
                  />
                  <span className="text-[14px] font-medium xl:inline">
                    {country}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex-1 w-full">{newsContent[selectedCountry]}</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Blog;

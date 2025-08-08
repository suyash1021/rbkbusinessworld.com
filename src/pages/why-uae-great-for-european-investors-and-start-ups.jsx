import React, { useRef, useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contacts from "@/pages/contacts";

export default function InUAE() {
  const sections = [
    "WhyUAEForEuropeanInvestorsAndStartUps",
    "WhyUAEForEuropeanInvestors",
    "HowToStartBusinessInUAE",
    "ReadyToStartBusinessInUAE",
  ];

  const refs = sections.reduce((acc, section) => {
    acc[section] = useRef(null);
    return acc;
  }, {});

  const [highlightedSection, setHighlightedSection] = useState(null);

  const scrollToSection = (ref, section) => {
    if (ref.current) {
      const headerHeight = document.querySelector("header")?.offsetHeight || 0;
      const offsetTop = ref.current.offsetTop - headerHeight;

      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
      setHighlightedSection(section);
    }
  };

  useEffect(() => {
    if (highlightedSection) {
      const timer = setTimeout(() => {
        setHighlightedSection(null);
      }, 10 * 60 * 1000);

      return () => clearTimeout(timer);
    }
  }, [highlightedSection]);

  return (
    <>
      <Header />
      <div className="xl:mt-14 lg:mt-14"> </div>
      <div className="flex flex-col   relative">
        <img
          src="/dubai-blog.jpg"
          alt="Invest in UAE"
          className="xl:h-[400px] lg:h-[400px] w-full relative mt-10"
        />

        <a
          href="/blog"
          className="inline-block text-black text-xl font-semibold font-inter  hover:text-blue-500 px-4 py-4 xl:mt-20 lg:mt-20 mt-14  absolute"
        >
          ←  Blog
        </a>
      </div>

      <div className="text-left font-inter ml-5   xl:mt-14 md:mb-0  md:text-left">
        <h2 className="font-bold text-[22px] xl:text-[35px] text-center xl:mb-10 lg:mb-10 mt-6  font-rajdhani">
          Why the UAE is the Best Choice for European Entrepreneurs and
          Start-Ups
        </h2>
      </div>

      <div className="ml-5 pt-10 font-inter flex xl:justify-start lg:justify-start  md:justify-start justify-center xl:ml-32">
        <ul className="space-y-2 list-decimal list-inside">
          {sections.map((section) => (
            <li
              key={section}
              className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
              onClick={() => scrollToSection(refs[section], section)}
            >
              {section.replace(/([A-Z])/g, " $1").trim()}
            </li>
          ))}
        </ul>
      </div>
      <div className="xl:ml-32 xl:mr-32 font-inter text-justify  ml-5 mr-5 mb-20 pt-10 flex flex-col space-y-6">
        <div
          ref={refs["WhyUAEForEuropeanInvestorsAndStartUps"]}
          className={
            highlightedSection === "WhyUAEForEuropeanInvestorsAndStartUps"
              ? "highlight"
              : ""
          }
        >
          <div className="space-y-6">
            <h1 className="font-bold text-[20px]">
              Why is UAE Great for European Investors and Start-Ups?
            </h1>
            <p>
              The UAE has positioned itself as a leading hub for European
              entrepreneurs and investors seeking to expand globally, offering a
              supportive and dynamic environment for international growth.
            </p>
            <p>
              <strong>
                15 Key Reasons Why the UAE is the Perfect Choice for European
                Investment:
              </strong>
            </p>
            <ol className="list-decimal space-y-4 ml-5">
              <li>
                <strong>Business-Friendly Tax System:</strong> The UAE stands
                out with its minimal corporate tax rates and zero personal
                income tax across most sectors. Free zones further enhance the
                appeal by allowing 100% foreign ownership, making it incredibly
                straightforward for Europeans to establish their businesses
                here.
              </li>
              <li>
                <strong>Booming Sectors and Innovation Opportunities:</strong>{" "}
                From technology and finance to real estate and tourism, the
                UAE’s key industries are experiencing impressive growth. With a
                strong focus on digital transformation and innovation, the
                country presents exciting prospects for European start-ups and
                investors.
              </li>
              <li>
                <strong>Stable Economy and Reliable Currency:</strong> With a
                GDP surpassing $500 billion and strategic diversification
                efforts under the UAE Vision 2030, the economy is thriving
                beyond oil. Additionally, the UAE Dirham’s fixed link to the US
                Dollar offers a secure financial environment, minimizing
                currency fluctuation risks for European investors.
              </li>
              <li>
                <strong>Investor-Friendly Visa Programs:</strong> Entrepreneurs
                from Europe can benefit from long-term residency options, such
                as the Golden Visa (valid up to 10 years), along with investor
                visas for both mainland and free zone businesses. These visas
                provide not only security but also the ability to bring family
                members to the UAE.
              </li>
              <li>
                <strong>Strong Trade Partnerships with Europe:</strong> As the
                European Union's top trading partner in the Gulf, the UAE sees
                annual trade exceeding €50 billion with the EU. Trade agreements
                and the country’s strategic location allow European businesses
                easy access to global markets and efficient export-import
                solutions.
              </li>
              <li>
                <strong>Access to Capital and Investors:</strong> With platforms
                like Dubai Future Accelerators, Hub71 in Abu Dhabi, and Sheraa
                in Sharjah, European entrepreneurs gain access to a rich
                ecosystem of venture capital, funding programs, and networking
                opportunities within thriving free zones like DIFC and ADGM.
              </li>
              <li>
                <strong>Multicultural Business Environment:</strong> Hosting
                over 200 nationalities, the UAE offers a truly global business
                landscape where English is widely spoken, and international
                business practices are the norm-making it easy for European
                companies to integrate and thrive.
              </li>
              <li>
                <strong>Industry-Specific Free Zones:</strong> The UAE boasts
                over 45 specialized free zones tailored to industries like tech,
                media, healthcare, and finance. Zones such as IFZA, JAFZA, DMCC,
                and Twofour54 provide full foreign ownership, tax benefits, and
                streamlined setup procedures, making them particularly
                attractive to European investors.
              </li>
              <li>
                <strong>Leadership in Sustainability:</strong> With major
                projects like the Mohammed bin Rashid Al Maktoum Solar Park and
                its Net Zero by 2050 goal, the UAE is advancing its green
                economy. European businesses in renewable energy,
                sustainability, and eco-friendly technologies will find ample
                growth opportunities here.
              </li>
              <li>
                <strong>Attractive Return on Investment (ROI):</strong> Sectors
                like real estate, logistics, and renewable energy continue to
                deliver strong returns due to high demand and ambitious
                infrastructure projects. Dubai's real estate, for example, saw
                transaction growth of 46% in 2023, while logistics are booming
                with initiatives like Etihad Rail.
              </li>
              <li>
                <strong>High Demand for European Brands:</strong> With a wealthy
                consumer base that values premium goods, European products and
                services-spanning fashion, automotive, food, and education-are
                in high demand, making the UAE a lucrative market for European
                companies.
              </li>
              <li>
                <strong>Protection from Double Taxation:</strong> Through over
                100 double taxation agreements, including many with European
                nations, the UAE ensures businesses aren't taxed twice on the
                same income, maximizing profitability for European enterprises.
              </li>
              <li>
                <strong>Innovation-Driven Market:</strong> With visionary
                projects like the UAE Artificial Intelligence Strategy 2031 and
                heavy investment in emerging technologies like fintech,
                blockchain, and autonomous transport, European innovators have
                immense opportunities to collaborate and expand in future-facing
                sectors.
              </li>
              <li>
                <strong>Low Risk and High Security:</strong> The UAE is one of
                the safest countries worldwide, boasting low crime rates and
                political stability. This secure environment makes it an
                excellent destination for European businesses seeking steady
                growth without major geopolitical concerns.
              </li>
              <li>
                <strong>Fast and Efficient Business Setup:</strong> Setting up a
                business in the UAE is remarkably straightforward, often
                completed within days. Supportive government initiatives like
                Dubai Business Hub and streamlined processes in free zones
                simplify the journey for European entrepreneurs.
              </li>
            </ol>
          </div>
        </div>
        <div
          ref={refs["WhyUAEForEuropeanInvestors"]}
          className={
            highlightedSection === "WhyUAEForEuropeanInvestors"
              ? "highlight"
              : ""
          }
        >
          <h1 className="font-bold text-[20px]">
            Why is UAE Great for European Investors?
          </h1>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              Tax advantages with low corporate taxes and no personal income
              tax.
            </li>
            <li>Strong trade relationships with Europe.</li>
            <li>
              Investor-friendly visa options including long-term residency.
            </li>
            <li>Access to world-class funding and accelerator programs.</li>
            <li>Safe, stable, and innovation-driven economy.</li>
          </ol>
        </div>

        <div
          ref={refs["HowToStartBusinessInUAE"]}
          className={
            highlightedSection === "HowToStartBusinessInUAE" ? "highlight" : ""
          }
        >
          <h1 className="font-bold text-[20px]">
            How to Start a Business in the UAE as a European Investor?
          </h1>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Choose your business activity.</li>
            <li>
              Select your business location: Mainland, Free Zone, or Offshore.
            </li>
            <li>Pick a legal structure (LLC, Sole Proprietorship, etc.).</li>
            <li>Register your business name.</li>
            <li>Obtain the required business license.</li>
            <li>
              Prepare necessary documents (passport copies, business plan,
              etc.).
            </li>
            <li>Secure office space.</li>
            <li>Open a corporate bank account.</li>
            <li>Apply for investor and employee visas.</li>
          </ol>
        </div>

        <div
          ref={refs["ReadyToStartBusinessInUAE"]}
          className={
            highlightedSection === "ReadyToStartBusinessInUAE"
              ? "highlight"
              : ""
          }
        >
          <h1 className="font-bold text-[20px]">
            Ready to Start Your Business in the UAE?
          </h1>
          <p>
            There’s never been a better time to launch your business in the UAE.
            With exceptional support, strategic benefits, and a thriving market,
            the UAE is your gateway to success.
          </p>
          <p>
            At RBK Business Setup, we specialize in guiding European
            entrepreneurs through the complete business setup process. Let us
            turn your ambitions into reality with expert support at every step.
          </p>
        </div>
      </div>

      <style jsx>{`
        .highlight {
          background-color: #e2f3f6;
          padding: 10px;
          border-radius: 5px;
        }
      `}</style>
      <Contacts />
      <Footer />
    </>
  );
}

import React, { useRef, useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contacts from "@/pages/contacts";

export default function InUAEtypecompany() {
  const sections = [
    "OverviewOfBusinessStructures",
    "CompanyFormationProcess",
    "AdvantagesOfBusinessSetup",
    "BusinessEntityTypes2025",
    "UAEJurisdictionsOverview",
    "SelectingRightCompanyStructure",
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
          src="/Types-of-Company-blog.jpg"
          alt="Invest in UAE"
          className="xl:h-[400px] lg:h-[400px] w-full relative mt-10"
        />

        <a
          href="/blog"
          className="inline-block text-black text-xl font-semibold font-inter hover:text-blue-500   px-4 py-4 xl:mt-20 lg:mt-20 mt-14 absolute"
        >
          ← Blog
        </a>
      </div>

      <div className="text-left font-inter ml-5   xl:mt-14 md:mb-0  md:text-left">
        <h2 className="font-bold text-[22px] xl:text-[35px] text-center xl:mb-10 lg:mb-10 mt-6 font-rajdhani">
          Business Structures in the UAE
        </h2>
      </div>

      <div className="ml-5 font-inter pt-10 flex xl:justify-start lg:justify-start md:justify-start justify-center xl:ml-32">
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
      <div className="xl:ml-32 font-inter xl:mr-32 text-justify ml-5 mr-5 mb-20 pt-10 flex flex-col space-y-6">
        <div
          ref={refs["OverviewOfBusinessStructures"]}
          className={
            highlightedSection === "OverviewOfBusinessStructures"
              ? "highlight"
              : ""
          }
        >
          <h1 className="font-bold text-[20px]">
            Overview of Business Structures in the UAE
          </h1>
          <p>
            The UAE stands out as a leading destination for entrepreneurs and
            investors due to its strong economy, modern infrastructure, and
            business-friendly policies. Before launching your business, it’s
            essential to understand the various types of companies available in
            the UAE.
          </p>
        </div>

        <div
          ref={refs["CompanyFormationProcess"]}
          className={
            highlightedSection === "CompanyFormationProcess" ? "highlight" : ""
          }
        >
          <h1 className="font-bold text-[20px]">
            What Does Company Formation in the UAE Involve?
          </h1>
          <p>
            Company formation involves legally registering your business under
            the UAE’s regulatory framework. This includes selecting the
            appropriate structure, securing necessary licenses, and meeting
            compliance requirements.
          </p>
        </div>

        <div
          ref={refs["AdvantagesOfBusinessSetup"]}
          className={
            highlightedSection === "AdvantagesOfBusinessSetup"
              ? "highlight"
              : ""
          }
        >
          <h1 className="font-bold text-[20px]">
            Key Advantages of Setting Up a Business in the UAE
          </h1>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Smooth and Efficient Setup</li>
            <li>Variety of Business Structures</li>
            <li>Global Networking Hub</li>
            <li>Investor Residency Options</li>
            <li>Support for Innovation</li>
            <li>Thriving Economy</li>
            <li>Attractive Tax Environment</li>
            <li>Full Foreign Ownership</li>
          </ol>
        </div>

        <div
          ref={refs["BusinessEntityTypes2025"]}
          className={
            highlightedSection === "BusinessEntityTypes2025" ? "highlight" : ""
          }
        >
          <h1 className="font-bold text-[20px]">
            Business Entity Types in the UAE (2025)
          </h1>
          <ul className="list-disc pl-5 space-y-2">
            <li>Limited Liability Company (LLC)</li>
            <li>Free Zone Company</li>
            <li>Offshore Company</li>
            <li>Branch Office</li>
            <li>Sole Proprietorship</li>
            <li>Civil Company</li>
          </ul>
        </div>

        <div
          ref={refs["UAEJurisdictionsOverview"]}
          className={
            highlightedSection === "UAEJurisdictionsOverview" ? "highlight" : ""
          }
        >
          <h1 className="font-bold text-[20px]">
            Understanding UAE Business Jurisdictions
          </h1>
          <p>
            Businesses in the UAE operate under three jurisdictions: Mainland,
            Free Zone, and Offshore. Each caters to unique objectives with
            distinct legal frameworks.
          </p>
        </div>

        <div
          ref={refs["SelectingRightCompanyStructure"]}
          className={
            highlightedSection === "SelectingRightCompanyStructure"
              ? "highlight"
              : ""
          }
        >
          <h1 className="font-bold text-[20px]">
            How to Select the Right Company Structure
          </h1>
          <p>
            Selecting the right setup depends on your goals, market, and
            operations. RBK Business Setup provides expert guidance to help you
            establish your business efficiently while ensuring full regulatory
            compliance.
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

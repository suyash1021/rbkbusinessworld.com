import React, { useRef, useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contacts from "@/pages/contacts";

export default function InUAELAW() {
  const sections = [
    "WhenDidCCL2021ComeIntoEffect",
    "OverviewOfNewUAECompaniesLaw",
    "WhichCompaniesAreCovered",
    "KeyUpdatesForPJSCs",
    "KeyUpdatesForLLCs",
    "EffectsOnMandAIPOsSPACs",
    "CSREnhancements",
    "HowRBKAssists",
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
          src="/UAE-Companies-Law-blog.png"
          alt="Invest in UAE"
          className="xl:h-[400px] lg:h-[400px] w-full relative mt-10"
        />

        <a
          href="/blog"
          className="inline-block text-black text-xl font-semibold font-inter hover:text-blue-500 px-4 py-4 xl:mt-20 lg:mt-20 mt-14 absolute"
        >
          ←  Blog
        </a>
      </div>

      <div className="text-left font-inter ml-5   xl:mt-14 md:mb-0  md:text-left">
        <h2 className="font-bold text-[22px] xl:text-[35px] text-center xl:mb-10 lg:mb-10 mt-6 font-rajdhani">
          Understanding the New UAE Companies Law: Opportunities and Compliance
        </h2>
      </div>

      <div className="ml-5 pt-10 flex xl:justify-start lg:justify-start md:justify-start justify-center xl:ml-32">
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
      <div className="xl:ml-32 xl:mr-32 text-justify ml-5 mr-5 mb-20 pt-10 flex flex-col space-y-6">
        <div
          ref={refs["WhenDidCCL2021ComeIntoEffect"]}
          className={
            highlightedSection === "WhenDidCCL2021ComeIntoEffect"
              ? "highlight"
              : ""
          }
        >
          <h1 className="font-bold text-[20px]">
            When Did CCL 2021 Come into Effect?
          </h1>
          <p>
            The UAE implemented its updated Companies Law (CCL 2021) on January
            2, 2022, replacing the earlier CCL 2015 as part of sweeping reforms
            for the UAE’s 50th anniversary. These changes aim to modernize
            corporate operations, support compliance, and create business
            opportunities.
          </p>
        </div>

        <div
          ref={refs["OverviewOfNewUAECompaniesLaw"]}
          className={
            highlightedSection === "OverviewOfNewUAECompaniesLaw"
              ? "highlight"
              : ""
          }
        >
          <h1 className="font-bold text-[20px]">
            Overview of the New UAE Companies Law
          </h1>
          <p>
            CCL 2021 requires businesses to update their documents and
            operations, offering more flexibility in capital structuring,
            mergers, and public listings. These reforms aim to attract foreign
            investments, boost corporate governance, and align with global
            standards.
          </p>
        </div>

        <div
          ref={refs["WhichCompaniesAreCovered"]}
          className={
            highlightedSection === "WhichCompaniesAreCovered" ? "highlight" : ""
          }
        >
          <h1 className="font-bold text-[20px]">
            Which Companies Are Covered by CCL 2021?
          </h1>
          <p>
            CCL 2021 applies to most onshore companies like LLCs and PJSCs,
            introducing new entities such as:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Special Purpose Acquisition Companies (SPACs)</li>
            <li>Special Purpose Vehicles (SPVs)</li>
          </ul>
          <p>
            Exemptions apply to government-owned and specific sector companies.
          </p>
        </div>

        <div
          ref={refs["KeyUpdatesForPJSCs"]}
          className={
            highlightedSection === "KeyUpdatesForPJSCs" ? "highlight" : ""
          }
        >
          <h1 className="font-bold text-[20px]">
            Key Updates for Public Joint Stock Companies (PJSCs)
          </h1>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Removal of minimum share value and authorized share capital.
            </li>
            <li>Ability to issue discounted shares with approvals.</li>
            <li>Company division into multiple entities.</li>
            <li>Director compensation of up to AED 200,000 annually.</li>
          </ul>
        </div>

        <div
          ref={refs["KeyUpdatesForLLCs"]}
          className={
            highlightedSection === "KeyUpdatesForLLCs" ? "highlight" : ""
          }
        >
          <h1 className="font-bold text-[20px]">
            Key Updates for Limited Liability Companies (LLCs)
          </h1>
          <ul className="list-disc pl-5 space-y-2">
            <li>Six-month board continuity extension.</li>
            <li>Supervisory Board for companies with over 15 partners.</li>
            <li>Digital shareholder meetings with reduced quorum.</li>
            <li>Statutory reserves reduced from 10% to 5%.</li>
          </ul>
        </div>

        <div
          ref={refs["EffectsOnMandAIPOsSPACs"]}
          className={
            highlightedSection === "EffectsOnMandAIPOsSPACs" ? "highlight" : ""
          }
        >
          <h1 className="font-bold text-[20px]">
            Effects on M&A, IPOs, and SPACs
          </h1>
          <p>
            The updated UAE Companies Law brings notable changes to Mergers &
            Acquisitions (M&A), Initial Public Offerings (IPOs), and the
            introduction of Special Purpose Acquisition Companies (SPACs):
          </p>
          <br />
          <p>
            <strong>Mergers & Acquisitions:</strong>
            <br />
            Under the CCL 2021, the process of M&A has been streamlined,
            allowing Public Joint Stock Companies (PJSCs) to issue shares either
            below or above their nominal value, as long as they secure approval
            from shareholders and the Securities and Commodities Authority
            (SCA).
          </p>
          <br />
          <p>
            <strong>Initial Public Offerings:</strong>
            <br />
            The new law introduces adjustments to IPO procedures, including a
            revised subscription window for public offerings that can run for up
            to 30 days, with the possibility of extension if needed.
          </p>
          <br />
          <p>
            <strong>Special Purpose Acquisition Companies (SPACs):</strong>
            <br />
            For the first time, CCL 2021 establishes a regulatory structure for
            SPACs, enabling these entities to be listed on the market and merge
            with private companies, offering an alternative route for businesses
            to become publicly traded.
          </p>
        </div>

        <div
          ref={refs["CSREnhancements"]}
          className={
            highlightedSection === "CSREnhancements" ? "highlight" : ""
          }
        >
          <h1 className="font-bold text-[20px]">
            Corporate Social Responsibility (CSR) Enhancements
          </h1>
          <p>
            PJSCs can now support social initiatives more freely with fewer
            restrictions on donations.
          </p>
        </div>

        <div
          ref={refs["HowRBKAssists"]}
          className={
            highlightedSection === "HowRBKAssists" ? "highlight" : ""
          }
        >
          <h1 className="font-bold text-[20px]">
            How RBK Business Setup Assists with Compliance
          </h1>
          <p>
            RBK Business Setup plays a vital role in guiding companies
            through the updated UAE Companies Law (CCL 2021). They offer
            professional support throughout the business registration process,
            making sure all legal requirements are met according to the latest
            standards. RBK provides tailored advice on choosing the right
            company structure, considering ownership rules, governance
            obligations, and helping secure the necessary licenses for mainland,
            free zone, or offshore setups.
          </p>
          <br />
          <p>
            Committed to ensuring full compliance, RBK assists businesses in
            meeting the new corporate governance, transparency, and reporting
            obligations. Beyond setup, they also manage visa and immigration
            processes, keeping companies aligned with current visa laws. RBK
            continues to support businesses after formation by handling
            modifications to company structures when needed, helping maintain
            investor confidence by optimizing business operations under the CCL
            framework.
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

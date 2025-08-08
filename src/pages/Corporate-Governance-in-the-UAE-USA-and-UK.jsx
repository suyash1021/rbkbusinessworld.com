import React, { useRef, useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contacts from "@/pages/contacts";

function UAE_USA_UK() {
  const sections = [
    "Why Corporate Governance Matters",
    "Corporate Governance Frameworks by Country",
    "Key Considerations for Business Owners",
    "Final Thoughts",
    "FAQ: Corporate Governance in the UAE, USA, and UK",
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

      <div className="xl:mt-14 mt-8 lg:mt-14" />
      <div className="flex flex-col relative">
        <img
          src="/dubai.jpg"
          alt="Invest in UAE"
          className="xl:h-[400px] lg:h-[400px] w-full relative mt-10"
        />
        <a
          href="/blog"
          className="inline-block text-black text-xl font-semibold font-inter hover:text-blue-500 px-4 py-4 xl:mt-20 lg:mt-20 mt-14 absolute"
        >
          ← Blog
        </a>
      </div>

      <div className="text-left font-inter ml-5 xl:mt-14 md:mb-0 md:text-left">
        <h2 className="font-bold text-[22px] xl:text-[35px] xl:text-center text-left xl:mb-10 lg:mb-10 mt-6 font-rajdhani">
          Corporate Governance in the UAE, USA, and UK: What Business Owners and
          Entrepreneurs Need to Know
        </h2>
        <div className="xl:px-20 space-y-4">
          <p>Published on RBK Business World –</p>
          <p>
            Navigating cross-border governance strategies is critical for
            businesses operating in global markets. This guide breaks down key
            frameworks in the UAE, USA, and UK, helping entrepreneurs align with
            UAE corporate governance regulations, SEC compliance for businesses,
            and UK Corporate Governance Code updates.
          </p>
        </div>
      </div>

      <div className="ml-5 pt-10 flex xl:justify-start justify-center xl:ml-32">
        <ul className="space-y-2 list-decimal list-inside">
          {sections.map((section) => (
            <li
              key={section}
              className="cursor-pointer text-blue-500 hover:translate-x-2 transform transition-transform duration-300"
              onClick={() => scrollToSection(refs[section], section)}
            >
              {section}
            </li>
          ))}
        </ul>
      </div>

      <div className="xl:ml-32 xl:mr-32 text-justify ml-5 mr-5 mb-20 pt-10 flex flex-col space-y-6">
        <div
          ref={refs["Why Corporate Governance Matters"]}
          className={
            highlightedSection === "Why Corporate Governance Matters"
              ? "highlight"
              : ""
          }
        >
          <h1 className="font-bold text-[20px]">
            Why Corporate Governance Matters
          </h1>
          <p>
            Corporate governance ensures transparency, accountability, and
            ethical decision-making, building trust with stakeholders and
            mitigating risks. Strong governance frameworks also enhance access
            to funding and long-term sustainability, especially with growing
            demands for ESG compliance in UAE, US, and UK markets.
          </p>
        </div>

        <div
          ref={refs["Corporate Governance Frameworks by Country"]}
          className={
            highlightedSection === "Corporate Governance Frameworks by Country"
              ? "highlight"
              : ""
          }
        >
          <h1 className="font-bold text-[20px]">
            Corporate Governance Frameworks by Country
          </h1>

          <div className="font-bold mt-2">1. United Arab Emirates (UAE)</div>
          <ul className="list-disc text-left ml-10 space-y-1">
            <li>
              <span className="font-bold">Legal Framework:</span> Governed by
              the UAE Commercial Companies Law (2021) and free zone regulations
              (e.g., DIFC and ADGM).
            </li>
            <li>
              <span className="font-bold">Regulatory Bodies:</span>
              <ul className="list-decimal ml-6">
                <li>
                  Dubai Financial Services Authority (DFSA): Regulates DIFC
                  entities.
                </li>
                <li>
                  Abu Dhabi Global Market (ADGM): Follows English common law.
                </li>
              </ul>
            </li>
            <li>
              <span className="font-bold">Key Features:</span>
              <ul className="list-decimal ml-6">
                <li>
                  Mandatory governance codes for public joint-stock companies.
                </li>
                <li>
                  Emphasis on family business governance (succession planning).
                </li>
                <li>Growing focus on ESG and sustainability reporting.</li>
              </ul>
            </li>
          </ul>

          <div className="font-bold mt-2">2. United States</div>
          <ul className="list-disc text-left ml-10 space-y-1">
            <li>
              <span className="font-bold">Legal Framework:</span> State laws
              (e.g., Delaware) and federal regulations (Sarbanes-Oxley,
              Dodd-Frank).
            </li>
            <li>
              <span className="font-bold">Regulatory Bodies:</span>
              <ul className="list-decimal ml-6">
                <li>Securities and Exchange Commission (SEC)</li>
                <li>NASDAQ/NYSE – Require board diversity</li>
              </ul>
            </li>
            <li>
              <span className="font-bold">Key Features:</span>
              <ul className="list-decimal ml-6">
                <li>Shift from shareholder to stakeholder capitalism.</li>
                <li>Strict anti-corruption laws (e.g., FCPA).</li>
              </ul>
            </li>
          </ul>

          <div className="font-bold mt-2">3. United Kingdom</div>
          <ul className="list-disc text-left ml-10 space-y-1">
            <li>
              <span className="font-bold">Legal Framework:</span> UK Corporate
              Governance Code (apply-or-explain).
            </li>
            <li>
              <span className="font-bold">Regulatory Bodies:</span>
              <ul className="list-decimal ml-6">
                <li>Financial Reporting Council (FRC)</li>
                <li>Financial Conduct Authority (FCA)</li>
              </ul>
            </li>
            <li>
              <span className="font-bold">Key Features:</span>
              <ul className="list-decimal ml-6">
                <li>
                  Stakeholder engagement and board diversity goals (e.g., 40%
                  women on FTSE boards).
                </li>
                <li>Executive compensation linked to performance.</li>
              </ul>
            </li>
          </ul>
        </div>

        <div
          ref={refs["Key Considerations for Business Owners"]}
          className={
            highlightedSection === "Key Considerations for Business Owners"
              ? "highlight"
              : ""
          }
        >
          <h1 className="font-bold mb-2 text-[20px]">
            Key Considerations for Business Owners
          </h1>
          <ul className="list-disc text-left ml-10 space-y-1">
            <li>
              <span className="font-bold">Legal Compliance:</span> Follow local
              laws (UAE, Delaware, UK Code).
            </li>
            <li>
              <span className="font-bold">Transparency:</span> Adopt
              audit/disclosure practices (SOX).
            </li>
            <li>
              <span className="font-bold">Board Structure:</span> Balanced board
              and diversity goals.
            </li>
            <li>
              <span className="font-bold">Succession Planning:</span> Especially
              critical for UAE family businesses.
            </li>
            <li>
              <span className="font-bold">ESG Integration:</span> Focus on
              sustainability reporting.
            </li>
            <li>
              <span className="font-bold">Pro Tip:</span> Tailor governance to
              business size.
            </li>
          </ul>
        </div>

        <div
          ref={refs["Final Thoughts"]}
          className={highlightedSection === "Final Thoughts" ? "highlight" : ""}
        >
          <a className="xl:text-2xl  font-bold">Final Thoughts </a>
          <p>
            Understanding corporate governance penalties worldwide is essential
            for global success. Whether scaling in Dubai, listing in New York,
            or expanding to London—proactive compliance builds trust and growth.
          </p>
        </div>

        <div
          ref={refs["FAQ: Corporate Governance in the UAE, USA, and UK"]}
          className={
            highlightedSection ===
            "FAQ: Corporate Governance in the UAE, USA, and UK"
              ? "highlight"
              : ""
          }
        >
          <div className="text-black p-6 md:p-10 rounded-lg mx-auto space-y-6">
            <h2 className="xl:text-2xl font-bold text-black">
              FAQ: Corporate Governance in the UAE, USA, and UK
            </h2>

            <div>
              <p className="font-semibold">
                Q1: How do governance frameworks differ?
              </p>
              <ul className="list-disc list-inside ml-4">
                <li>
                  <strong>UAE:</strong> Hybrid model with free zone rules.
                </li>
                <li>
                  <strong>USA:</strong> Decentralized, shareholder-focused.
                </li>
                <li>
                  <strong>UK:</strong> Principles-based, stakeholder-focused.
                </li>
              </ul>
            </div>

            <div>
              <p className="font-semibold">
                Q2: Do SMEs need formal governance?
              </p>
              <p>
                Yes! SME frameworks help avoid fraud, improve clarity, and build
                trust.
              </p>
            </div>

            <div>
              <p className="font-semibold">
                Q3: What’s a governance must-do for startups?
              </p>
              <p>
                Define roles, set financial controls, and create shareholder
                agreements.
              </p>
            </div>

            <div>
              <p className="font-semibold">
                Q4: Penalties for poor governance?
              </p>
              <ul className="list-disc list-inside ml-4">
                <li>Fines (e.g., SEC violations).</li>
                <li>Reputational damage (e.g., UK censure).</li>
                <li>License revocation (UAE free zones).</li>
              </ul>
            </div>

            <div>
              <p className="font-semibold">
                Q5: How to manage cross-border governance?
              </p>
              <p>Hire local legal advisors and use global compliance tools.</p>
            </div>
          </div>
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

export default UAE_USA_UK;

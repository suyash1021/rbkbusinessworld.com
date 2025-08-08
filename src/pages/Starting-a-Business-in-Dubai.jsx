import React, { useRef, useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contacts from "@/pages/contacts";

function Dubai() {
  const sections = [
    "Why Dubai in 2025? ",
    "Business Setup Options in 2025 ",
    "Key Updates & Tips for 2025 ",
    "Why Partner with Avyanco? ",
    "Seize 2025’s Opportunities in Dubai! ",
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
          src="/dubai-business.jpg"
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
          Starting a Business in Dubai, UAE: 2025 Updated Guide
        </h2>
        <div className="xl:px-20 space-y-4">
          <p> Unlocking Opportunities in a Global Hub–</p>
          <p>
            Dubai continues to reign as a premier destination for entrepreneurs
            and investors in 2025, offering a dynamic ecosystem for business
            growth. With its forward-thinking policies, strategic location, and
            cutting-edge infrastructure, the city remains a beacon for global
            commerce. This updated guide explores the latest insights and steps
            to start a business in Dubai in 2025, ensuring you unlock the best
            business opportunities in Dubai 2025.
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
          ref={refs["Why Dubai in 2025? "]}
          className={
            highlightedSection === "Why Dubai in 2025? " ? "highlight" : ""
          }
        >
          <h1 className="font-bold text-[20px]">Why Dubai in 2025?</h1>
          <a className="font-bold">Tax Advantages:</a>
          <li>
            <span className="font-bold">0% Personal Income Tax: </span>
            Retain full earnings, making it one of the most tax-efficient
            locations to set up a company in Dubai.
          </li>

          <li>
            <span className="font-bold">Corporate Tax: </span>A competitive 9%
            rate on mainland profits, with 0% for Free Zone businesses engaged
            in Qualifying Activities (e.g., trading, logistics, tech).
          </li>
          <li>
            <span className="font-bold">Foreign Ownership in Dubai 2025: </span>
            Dubai now allows 100% foreign ownership in 95% of mainland sectors
            (exceptions: oil, gas, and security). Free Zones still offer full
            ownership, ideal for those looking to invest in Dubai.
          </li>
          <li>
            <span className="font-bold">Digital Transformation: </span>
            <ul className="list-decimal ml-6">
              <p>
                Dubai has embraced a digital transformation, simplifying the
                process for entrepreneurs. Tools like the Dubai Now App and
                Virtual Company Licenses cater to remote startups, further
                enhancing Dubai's appeal as a tech-savvy destination for
                business.
              </p>
            </ul>
          </li>
          <li>
            <span className="font-bold">Sustainability Focus: </span>
            <ul className="list-decimal ml-6">
              <p>
                The UAE is also pushing for a greener future with incentives for
                sustainability business initiatives under the UAE Net Zero 2050
                Strategy, including grants for renewable energy and ESG-focused
                businesses. These UAE net zero 2050 green business opportunities
                are crucial for businesses in sectors related to environmental
                sustainability.
              </p>
            </ul>
          </li>
          <li>
            <span className="font-bold">Global Connectivity: </span>
            <ul className="list-decimal ml-6">
              <p>
                Dubai’s advanced infrastructure offers unparalleled global
                connectivity. With Dubai South’s Aerospace Hub and an expanded
                Jebel Ali Port, the city continues to be a logistics powerhouse,
                strategically located to serve as a gateway between Europe,
                Asia, and Africa.
              </p>
            </ul>
          </li>
        </div>

        <div
          ref={refs["Business Setup Options in 2025 "]}
          className={
            highlightedSection === "Business Setup Options in 2025 "
              ? "highlight"
              : ""
          }
        >
          <h1 className="font-bold text-[20px]">
            Business Setup Options in 2025
          </h1>

          <div className="font-bold mt-2">Mainland Company: </div>
          <ul className="list-disc text-left ml-10 space-y-1">
            <li>
              Operate anywhere in the UAE and bid for government contracts.
            </li>
            <li>
              <span className="font-bold">New for 2025: </span>
              Full foreign ownership is now available in sectors like
              agriculture, manufacturing, and fintech, expanding business
              opportunities in Dubai for expats.
            </li>
            <li>
              <span className="font-bold">Free Zone Company: </span>
              <ul className="list-disc ml-6">
                <li>
                  100% ownership, tax exemptions, and custom duty benefits.
                </li>
                <li>
                  Explore emerging{" "}
                  <a className="font-bold">Free Zones in Dubai for startups </a>{" "}
                  like <a className="font-bold">Dubai Metaverse Free Zone </a>{" "}
                  for web3 ventures or{" "}
                  <a className="font-bold"> Dubai Media City 2.0 </a> for AI and
                  VR content creators.
                </li>
              </ul>
            </li>
          </ul>

          <div className="font-bold mt-2">Offshore Company: </div>
          <ul className="list-disc text-left ml-10 space-y-1">
            <li>
              Ideal for asset protection and international trade, particularly
              for companies looking to leverage Dubai’s business infrastructure
              for cross-border operations.
            </li>

            <div className="font-bold mt-2">
              10 Steps to Launch Your Business in 2025{" "}
            </div>
            <li>
              <span className="font-bold">1. Market Research:</span>
              Use AI-driven tools like Dubai Chamber’s Market Intelligence
              Platform to assess demand and understand the Dubai 2025 market
              trends.
            </li>
            <li>
              <span className="font-bold">2. Choose Jurisdiction:</span>
              Decide whether to opt for a Mainland, Free Zone, or Offshore
              Company based on your target market (local, export, or
              international).
            </li>
            <li>
              <span className="font-bold">3. Legal Structure:</span>
              Choose the right structure for your business: LLC, Sole
              Proprietorship, Holding Company, or Digital Freelancer License for
              remote workers.
            </li>
            <li>
              <span className="font-bold">4. Name Approval:</span>
              Submit your business name for approval through DED’s Smart
              Business Registration portal.
            </li>
            <li>
              <span className="font-bold">5. Licensing:</span>
              Apply for a Commercial, Industrial, Tourism, or Tech License
              (including the new AI Development License for tech startups).
            </li>
            <li>
              <span className="font-bold">6.Documentation:</span>
              Digitally upload your Memorandum of Association (MoA), passport
              copies, and any necessary sustainability plans if applying for
              green business incentives.
            </li>
            <li>
              <span className="font-bold">7. Office Space:</span>
              Choose between flexible options such as Hybrid Workspaces or
              eco-friendly office buildings that align with Dubai’s focus on
              sustainability.
            </li>
            <li>
              <span className="font-bold">8. Visa Solutions:</span>
              Explore Dubai business visa options 2025 such as the Golden Visa,
              which grants 10-year residency to investors, entrepreneurs, and
              tech talent, or the Green Visa for freelancers.
            </li>
            <li>
              <span className="font-bold">9.Banking:</span>
              Leverage fintech-friendly banks like Wio Business for instant
              digital account setups tailored to your Dubai e-commerce business
              setup.
            </li>
            <li>
              <span className="font-bold">9.Banking:</span>
              Leverage fintech-friendly banks like Wio Business for instant
              digital account setups tailored to your Dubai e-commerce business
              setup.
            </li>
            <li>
              <span className="font-bold">10.Compliance:</span>
              Use blockchain-powered platforms for automated VAT filings and
              audit trails, ensuring smooth compliance with Dubai’s evolving
              business laws.
            </li>
          </ul>
        </div>

        <div
          ref={refs["Key Updates & Tips for 2025 "]}
          className={
            highlightedSection === "Key Updates & Tips for 2025 "
              ? "highlight"
              : ""
          }
        >
          <h1 className="font-bold mb-2 text-[20px]">
            Key Updates & Tips for 2025
          </h1>
          <ul className="list-disc text-left ml-10 space-y-1">
            <li>
              <span className="font-bold">Digital Currency:</span> F With a
              growing acceptance of crypto payments, Dubai is becoming a hub for
              businesses to transact digitally, with Central Bank-approved
              licenses for crypto operations.
            </li>
            <li>
              <span className="font-bold">E-Commerce:</span>{" "}
              <a className="font-bold">Register on Dubai CommerCity </a> for
              tax-free online trading, providing access to a massive digital
              market across the Middle East and beyond.
            </li>
            <li>
              <span className="font-bold">Costs:</span> Setting up a business in
              Dubai can range from AED 7,000–25,000, depending on the license
              type and office size
            </li>
            <li>
              <span className="font-bold">Timeline:</span> Thanks to digital
              licenses, businesses can be set up in as little as 48 hours,
              providing entrepreneurs with fast and efficient processes.
            </li>
          </ul>
        </div>

        <div
          ref={refs["Why Partner with Avyanco? "]}
          className={
            highlightedSection === "Why Partner with Avyanco? "
              ? "highlight"
              : ""
          }
        >
          <a className="xl:text-2xl  font-bold">Why Partner with Avyanco? </a>
          <p>
            Avyanco, a top-tier consultancy, offers{" "}
            <a className="font-bold"> end-to-end support </a>for your business
            setup in Dubai. From <a className="font-bold"> AI-powered setup </a>{" "}
            for optimized licensing and approvals to{" "}
            <a className="font-bold">sustainability advisory </a> and{" "}
            <a className="font-bold"> visa fast-tracking for Golden Visas </a> ,
            Avyanco ensures your business launches smoothly in 2025.
          </p>
          <a className="font-bold"> Contact Us: </a>
          <div className=" text-black text-sm p-4 flex flex-col xl:flex-col items-start xl:items-start  ">
            <div className="flex items-center gap-1">
              <span className="text-red-500">📞</span>
              <span>+971 50 8791777</span>
              <span className="text-black">(WhatsApp)</span>
              <span className="mx-2 text-black">|</span>
              <span className="flex items-center gap-1">
                <span className="text-blue-400">📧</span>
                <a href="mailto:info@avyanco.com" className="hover:underline">
                  info@avyanco.com
                </a>
              </span>
            </div>
            <br></br>
            <div className="flex items-center gap-1">
              <span className="text-blue-500">🌐</span>
              <a href="#" className="hover:underline">
                Explore our Metaverse Office for virtual consultations.
              </a>
            </div>
          </div>
        </div>

        <div
          ref={refs["Seize 2025’s Opportunities in Dubai! "]}
          className={
            highlightedSection === "Seize 2025’s Opportunities in Dubai! "
              ? "highlight"
              : ""
          }
        >
          <div className="text-black  text-left  w-full p-6   mx-full space-y-6">
            <a className="xl:text-2xl font-bold text-black">
              Seize 2025’s Opportunities in Dubai!
            </a>

            <p className="font-semibold">
              With its <a className="font-bold"> progressive policies </a> and{" "}
              <a className="font-bold"> innovation-driven economy </a> , Dubai
              is your gateway to global success. Whether you’re a tech startup,
              sustainability pioneer, or digital nomad, the city offers
              unmatched potential. Start your journey today with{" "}
              <a className="font-bold"> Avyanco’s expertise. 🚀</a>
            </p>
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

export default Dubai;

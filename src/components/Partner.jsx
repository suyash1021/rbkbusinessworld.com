import React from "react";
import Contacts from "@/pages/contacts";
const steps = [
  {
    id: "01",
    title: "Register",
    image: "/registert.png",
    href: "contact",
    // Replace with actual image URL
  },
  {
    id: "02",
    title: "Sign",
    image: "/sign.png",
    href: "contact",
    // Replace with actual image URL
  },
  {
    id: "03",
    title: "Submit",
    image: "/submit.png",
    href: "/contact",
    // Replace with actual image URL
  },
];

const services = [
  {
    id: 1,
    title: "Competitive Commission Structure",
    description: "Earn high commissions with our competitive structure.",
    icon: "💰",
  },
  {
    id: 2,
    title: "Marketing Support",
    description: "Access a range of marketing resources to boost sales.",
    icon: "📢",
  },
  {
    id: 3,
    title: "Sales Academy",
    description: "Enhance your skills with our training programs.",
    icon: "🎓",
  },
  {
    id: 4,
    title: "Immediate Payments",
    description: "Receive your payments quickly and efficiently.",
    icon: "💲",
  },
  // {
  //   id: 5,
  //   title: "Networking Events",
  //   description: "Connect with industry leaders and peers.",
  //   icon: "🤝",
  // },
];

const ProcessSteps = () => {
  return (
    <>
      <div className="mt-14 ">
        <div
          className="relative bg-cover bg-center  md:h-[500px] xl:mt-14 lg:h-[600px] flex text-start justify-start items-start"
          style={{ backgroundImage: "url('/aboutusimg.jpg')" }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-20"></div>
          <div className="relative z-10 mt-20 w-full px-6 md:px-12 pt-10">
            <div className="w-full">
              <a
                data-aos="fade-up"
                className="text-white text-4xl font-rajdhani md:text-5xl font-bold block"
              >
                Partner
              </a>
              <div className="flex justify-start font-inter items-start space-x-2 text-white mt-2">
                <a href="/" className="text-lg font-semibold">
                  Home
                </a>
                <span className="text-green-500">&#x3e;</span>
                <a
                  href="/partner"
                  className="text-lg text-green-500 font-semibold"
                >
                  Partner
                </a>
              </div>
            </div>
          </div>
        </div>
        <section className=" text-white py-5 px-6 ">
          <div className="max-w-6xl md:w-full  mx-auto   flex xl:flex md:flex-col flex-col lg:flex-row xl:flex-row items-center justify-between">
            <div data-aos="zoom-in-up" className="xl:w-1/2 md:w-full">
              <h3 className="text-md uppercase font-arimo tracking-wide text-green-500 font-bold">
                Work Process
              </h3>
              <h2 className="xl:text-5xl lg:text-5xl text-2xl md:text-4xl  font-rajdhani text-black  font-bold mt-2 mb-4">
                Helping You Reach Your <br /> Innovative Services
              </h2>
              <p className="text-black font-inter max-w-md mb-6">
                Discover our various offerings designed to support and grow your
                business effectively.
              </p>
              <a href="/contact">
                <button className="bg-green-500 font-rajdhani hover:bg-blue-500 text-black px-6 py-3 border mb-10  hover:border-black rounded-full font-semibold flex items-center gap-2  transition">
                  Become a Channel Partner Now
                </button>
              </a>
            </div>

            <div
              data-aos="fade-down"
              className="grid grid-cols-1  md:grid-cols-2 gap-6 md:w-full xl:w-1/2"
            >
              {services.map((service) => (
                <div
                  key={service.id}
                  className=" bg-[#d9f7e2] text-black p-6 rounded-lg shadow-md relative transform transition hover:bg-[#1982C5] hover:text-white"
                >
                  <span className="absolute  top-4 right-6 text-black text-3xl font-bold">
                    {service.id.toString().padStart(2, "0")}
                  </span>
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-rajdhani font-semibold">
                    {service.title}
                  </h3>
                  <p className="mt-2 font-arimo">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <a
          data-aos="zoom-in-up"
          className="xl:text-5xl  font-rajdhani md:text-4xl  mt-24 lg:text-5xl  text-3xl font-bold text-center block xl:mb-5 mb-5 py-4"
        >
          How to Become an Affiliate Partner
        </a>
        <div className="flex flex-col   md:flex-row justify-center items-center  mt-5 gap-12 p-12">
          {steps.map((step, index) => (
            <div
              key={index}
              className="text-center transition-transform duration-500 hover:scale-110  w-80 relative"
            >
              <a href="/contact">
                <div
                  data-aos="zoom-in"
                  className=" border border-white rounded-full bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] w-56 h-56 mx-auto flex justify-center items-center"
                >
                  <div className="absolute transition-transform duration-500 hover:scale-110  w-32 h-32 border-4 border-[#1A82C3] rounded-full"></div>
                  <img
                    src={step.image}
                    className="rounded-full transition-transform duration-500 hover:scale-110  w-20 h-20   "
                  />
                  <div className="absolute bg-gradient-to-bl transition-transform duration-500 hover:scale-110  from-[#d3edff] via-[#edf8f0] to-[#d9f7e2]  text-4xl border-4 border-[#1A82C3] rounded-full font-bold p-2 text-green-600 bottom-40 right-4 opacity-80">
                    {step.id}
                  </div>
                </div>
                <h3 className="text-2xl text-black  font-rajdhani font-semibold mt-6">
                  {step.title}
                </h3>
              </a>
            </div>
          ))}
        </div>
        <div className="xl:mb-20 mb-10 xl:flex flex justify-center  xl:justify-center xl:items-center">
          <a
            href="contact"
            className="bg-green-600  text-2xl font-rajdhani hover:bg-blue-500 text-white py-3 px-6 rounded-full font-semibold shadow-md inline-block"
          >
            Get Started Now
          </a>
        </div>
        <div className="w-full max-w-6xl mx-auto p-6 grid gap-16 lg:flex lg:items-center">
          {/* Left Section - Image */}
          <div
            data-aos="zoom-out-right"
            className="lg:w-1/2 flex justify-center"
          >
            <img
              src="/consultant.jpg"
              alt="Business Discussion"
              className="rounded-xl h-full shadow-md"
            />
          </div>

          {/* Right Section - Content */}
          <div
            data-aos="zoom-out-right"
            className="lg:w-1/2 font-inter space-y-2"
          >
            <h2 className="xl:text-4xl  lg:text-4xl text-3xl font-rajdhani font-bold text-black">
              Expert Business Advisers
            </h2>
            <p className="text-[16px]  text-black">
              With expertise in the USA, UK, UAE and Singapore, we help
              businesses tackle challenges and seize growth opportunities.
            </p>
            <p className="text-[16px] text-black">
              From startups to established firms, we guide you through growth,
              investmentand international tax planning.
            </p>

            <ul className="list-disc text-[16px] list-inside text-black space-y-1">
              <li>Creative Professionals & Contractors</li>
              <li>Hospitality & Real Estate Ventures</li>
              <li>Technology & Digital Enterprises</li>
              <li>Healthcare & Medical Practitioners</li>
              <li>Family-Owned & Private Businesses</li>
            </ul>

            <div className="py-3">
              <a
                href="contact"
                className="bg-green-600 hover:bg-blue-500 text-white py-3 px-6 rounded-lg font-semibold shadow-md inline-block"
              >
                Get Started Now
              </a>
            </div>
          </div>
        </div>

        <div className="w-full max-w-5xl mx-auto p-6 grid gap-8">
          {/* Section Wrapper */}
          <div className="relative flex flex-col items-center text-center">
            {/* Curved Image Container */}

            {/* Section Title */}
            <h2 className=" text-2xl  xl:text-5xl   md:text-4xl font-rajdhani font-bold mt-6">
              Why Choose Business World Business Services?
            </h2>
          </div>

          {/* Service Sections */}
          <div className="grid md:grid-cols-2 gap-6">
            <div
              data-aos="fade-up"
              className="p-10 bg-gradient-to-bl transition-transform duration-500 hover:scale-105 from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] border-blue-500 border rounded-tl-[50%] rounded-br-[50%] shadow-md"
            >
              <h3 className="text-xl xl:text-2xl lg:text-2xl md:text-2xl   mt-8 font-rajdhani font-semibold">
                🎓 EXPERTISE YOU CAN TRUST
              </h3>
              <p className=" mt-4 font-arimo">
                Gain access to a skilled team of certified business accountants
                who undergo continuous professional development. Our experts
                stay updated with the latest tax regulations and accounting
                standards, ensuring that your business receives top-tier
                financial services at all times.
              </p>
            </div>

            <div
              data-aos="fade-up"
              className="p-10 transition-transform duration-500 hover:scale-105 bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] border-blue-500 border rounded-tl-[50%] rounded-br-[50%] shadow-md"
            >
              <h3 className="text-xl xl:text-2xl lg:text-2xl md:text-2xl  mt-8 font-rajdhani font-semibold">
                🧑‍💼 TAILORED SOLUTIONS FOR YOUR BUSINESS
              </h3>
              <p className="font-arimo">
                Every business is unique and we recognize its distinct
                challenges. That’s why your dedicated accountant will take the
                time to understand your company’s needs. Our approach allows us
                to offer personalized guidance whether you need tax filing
                assistance or strategic growth planning.
              </p>
            </div>

            <div
              data-aos="fade-up"
              className="p-12 transition-transform duration-500 hover:scale-105 bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] border-blue-500 border rounded-tl-[50%] rounded-br-[50%] shadow-md"
            >
              <h3 className="text-xl xl:text-2xl lg:text-2xl md:text-2xl  mt-8 font-rajdhani font-semibold">
                💰 TRANSPARENT PRICING WITH NO HIDDEN COSTS
              </h3>
              <p className="font-arimo mt-4">
                We work on a fixed-fee model, ensuring there are no unexpected
                expenses. Plus, we back our services with a full money-back
                guarantee something few accounting firms offer. With us, you
                always know what to expect, allowing you to manage your finances
                with confidence.
              </p>
            </div>

            <div
              data-aos="fade-up"
              className="p-10 transition-transform duration-500 hover:scale-105 bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] border-blue-500 border rounded-tl-[50%] rounded-br-[50%] shadow-md"
            >
              <h3 className="text-xl xl:text-2xl lg:text-2xl md:text-2xl xl:mt-12 lg:mt-12 md:mt-16 mt-8 font-rajdhani font-semibold">
                📞 DEDICATED BUSINESS SUPPORT
              </h3>
              <p className="font-arimo mt-4">
                Every client receives unlimited support via phone, emailor in
                person. Whether you’re a startup or a well-established
                enterprise, we’re here to assist you at every stage. Reach out
                to us for expert advice or simply stop by for a consultation.
              </p>
            </div>

            <div
              data-aos="fade-up"
              className="p-10 transition-transform duration-500 hover:scale-105 bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2] border-blue-500 border rounded-tl-[50%] rounded-br-[50%] shadow-md"
            >
              <h3 className="text-xl xl:text-2xl lg:text-2xl md:text-2xl xl:mt-14 lg:mt-14 mt-8 font-rajdhani font-semibold">
                ☁️ SEAMLESS CLOUD ACCOUNTING
              </h3>
              <p className="font-arimo mt-4">
                Your accounting software should work for you not the other way
                around. As modern accountants, we’ve partnered with
                industry-leading platforms like Xero and QuickBooks, offering
                user-friendly and customizable solutions to simplify your
                financial management.
              </p>
            </div>

            <div
              data-aos="fade-up"
              className="p-12 transition-transform duration-500 hover:scale-105 bg-gradient-to-bl from-[#d3edff] via-[#edf8f0] to-[#d9f7e2]  border-blue-500 border rounded-tl-[50%] rounded-br-[50%] shadow-md"
            >
              <h3 className="text-xl xl:text-2xl lg:text-2xl md:text-2xl  mt-8 font-rajdhani font-semibold">
                📊 SPECIALIZED ACCOUNTING SERVICES
              </h3>
              <p className="font-arimo mt-4">
                As a premier accounting firm, we offer tailored solutions to
                tackle complex business challenges. High-growth companies can
                benefit from our outsourced financial director services, cash
                flow forecasting, management reporting and financial monitoring
                helping you make informed decisions with confidence.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Contacts />
    </>
  );
};

export default ProcessSteps;

import React, { useState, useEffect, useRef } from "react";

// Counter component to auto count the numbers
const Counter = ({ targetNumber }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startCount = 0;
    const increment = targetNumber / 100; // Customize speed by changing divisor
    const interval = setInterval(() => {
      startCount += increment;
      setCount(Math.floor(startCount));

      if (startCount >= targetNumber) {
        clearInterval(interval);
        setCount(targetNumber); // Make sure it stops exactly at the target
      }
    }, 20); // Speed of counting animation (milliseconds)

    return () => clearInterval(interval);
  }, [targetNumber]);

  return <span>{count}+</span>;
};

// Main component
const AutoCountView = () => {
  const currencyCount = 20; // Updated currency count
  const countryCount = 50; // Still 180 countries
  const customerCount = 1200; // Updated customer count

  const [startCounting, setStartCounting] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCounting(true); // Start counting when the section is visible
        }
      },
      { threshold: 0.1 } // Start when 10% of the section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <div ref={sectionRef} className="text-center font-sans  text-black">
      <div className="xl:flex lg:flex flex-col md:flex-row justify-around  flex-wrap px-4 font-rajdhani space-y-10 xl:space-y-0 lg:space-y-0">
        {/* Currencies Counter */}
        <div
          data-aos="fade-up"
          className=" w-full md:w-1/3 flex justify-center"
        >
          <div>
            <h1 className="text-5xl md:text-6xl font-bold">
              {startCounting && <Counter targetNumber={currencyCount} />}
            </h1>
            <p className="flex items-center text-xl md:text-2xl font-bold text-gray-500 justify-center mt-2">
              <img
                className="w-10 h-10 mr-2"
                src="/Experience.png"
                alt="Currencies Icon"
              />
              Years of Experience
            </p>
          </div>
        </div>

        {/* Countries Counter */}
        <div
          data-aos="fade-down"
          className=" w-full md:w-1/3 flex justify-center"
        >
          <div>
            <h1 className="text-5xl md:text-6xl font-bold">
              {startCounting && <Counter targetNumber={countryCount} />}
            </h1>
            <p className="flex items-center text-xl md:text-2xl font-bold text-gray-500 justify-center mt-2">
              <img
                className="w-10 h-10 mr-2"
                src="/Team-members.png"
                alt="Countries Icon"
              />
              Team members
            </p>
          </div>
        </div>

        {/* Customers Counter */}
        <div
          data-aos="fade-up"
          className=" w-full md:w-1/3 flex justify-center"
        >
          <div>
            <h1 className="text-5xl md:text-6xl font-bold">
              {startCounting && <Counter targetNumber={customerCount} />}
            </h1>
            <p className="flex items-center text-xl md:text-2xl font-bold text-gray-500 justify-center mt-2">
              <img
                className="w-10 h-10 mr-2"
                src="/satisfied-clients.png"
                alt="Customers Icon"
              />
              satisfied clients
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutoCountView;

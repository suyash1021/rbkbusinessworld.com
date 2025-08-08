// components/WhatsAppButton.js

import { useState } from "react";
import "animate.css";
const WhatsAppButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const contacts = [
    // {
    //   name: "Sagar Kedari",
    //   image: "/Sagar_kedari.webp", // Update with the actual path
    //   whatsappLink:
    //     "https://api.whatsapp.com/send/?phone=%2B91 98231 23103&text=+Hi+there+%0A++++&type=phone_number&app_absent=0",
    // },
    {
      name: "Darshan Kadam",
      image: "/darshan-kadam.webp", // Update with the actual path
      whatsappLink:
        "https://api.whatsapp.com/send/?phone=%2B91 72192 17899&text=+Hi+there+%0A++++&type=phone_number&app_absent=0",
    },
    {
      name: "Anshul Meshram",
      image: "/meshramanshul1024@gmail.com_Photograph[1].jpg", // Update with the actual path
      whatsappLink:
        "https://api.whatsapp.com/send/?phone=%2B91 74988 43839&text=+Hi+there+%0A++++&type=phone_number&app_absent=0",
    },
    {
      name: "Jay Shelar",
      image: "/jay_rbk.jpg", // Update with the actual path
      whatsappLink:
        "https://api.whatsapp.com/send/?phone=%2B1918793947909&text=+Hi+there+%0A++++&type=phone_number&app_absent=0",
    },
    {
      name: "Arshia Jhaveri",
      image: "/jay_rbk.jpg", // Update with the actual path
      whatsappLink:
        "https://api.whatsapp.com/send/?phone=%2B1918793947909&text=+Hi+there+%0A++++&type=phone_number&app_absent=0",
    },
  ];

  return (
    <div className="fixed xl:right-4 lg:right-4 right-1 z-60  xl:bottom-10 lg:bottom-10 animate__pulse animate__animated bottom-0 ">
      {isOpen && (
        <div className="bg-white shadow-lg rounded-lg p-4 mb-2 w-72 absolute bottom-0 right-0">
          <div className="flex justify-between items-center border-b pb-2  ">
            <div className="flex items-center align-middle">
              <img
                src="/BUSINESS_WORLD.webp"
                href="/"
                alt="RBK Business World"
                className=" h-10 align-center mt-2 mb-2 "
              />{" "}
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-blue-500 text-4xl"
            >
              &times;
            </button>
          </div>
          {contacts.map((contact, index) => (
            <div
              key={index}
              className="flex items-center  hover:bg-gray-200 cursor-pointer"
              onClick={() => window.open(contact.whatsappLink, "_blank")}
            >
              <img
                src={contact.image}
                alt={contact.name}
                className="  h-12  rounded-full mr-3"
              />

              <div>
                <div className="font-bold  font-rajdhani">{contact.name}</div>

                <div className="text-green-500 text-sm mt-0">
                  Business Consultant
                </div>
                <div className="text-sm  text-gray-400">
                  online <span className="text-green-500 ">●</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="xl:w-12 xl:h-12 lg:w-12 lg:h-12 w-9 h-9 bg-green-500 flex justify-center items-center rounded-full animate__animated animate__pulse animate__infinite"
      >
        <img
          src="/whatsapp-logo copy.png"
          alt="WhatsApp"
          className="xl:w-8 xl:h-8 lg:w-8 lg:h-8 w-7 h-7"
        />
      </button>
    </div>
  );
};

export default WhatsAppButton;

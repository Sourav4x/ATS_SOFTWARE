import React from "react";
import logo from "./image.png"; 

const Footer = ({ darkMode }) => {
  return (
    <footer
      className={`px-8 py-6 mt-auto ${
        darkMode ? "bg-gray-800 text-gray-300" : "bg-gray-200 text-gray-800"
      }`}
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Logo + Brand */}
        <div className="flex items-center gap-3">
          <img src={logo} alt="Company Logo" className="h-10 w-auto" />
          <div>
            <p className="font-bold text-lg">SHA Infotech</p>
            <p className="text-sm">Empowering Careers</p>
          </div>
        </div>

        {/* Contact Info */}
        <div className="text-sm leading-6">
          <p>Email: <a href="mailto:contact@sha-infotech.com" className="underline">contact@sha-infotech.com</a></p>
          <p>Phone: 033 4603 8061</p>
        </div>
      </div>

      <div className="text-center text-xs mt-4">
        © {new Date().getFullYear()} SHA INFOTECH SOLUTIONS. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

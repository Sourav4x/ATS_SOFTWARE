import React from "react";
import clsx from "clsx";
import logo from "./image.png"; 
const Footer= ({ darkMode }) => {
    return (
<footer
        className={clsx(
          "py-6 border-t mt-10",
          darkMode ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-white"
        )}
      >
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-6">
          <div className="flex items-center gap-2">
            <img
              src={logo} 
              alt="Company Logo"
              className="h-10 w-auto"
            />
            <span className="font-semibold text-lg">SHA Infotech</span>
          </div>

          <div className="text-center md:text-right text-sm">
            <p>Email: contact@sha-infotech.com</p>
            <p>Phone: 033 4603 8061,</p>
            <p>© {new Date().getFullYear()} SHA INFOTECH SOLUTIONS. All rights reserved.</p>
          </div>
        </div>
      </footer>
    )};
     export  default Footer;
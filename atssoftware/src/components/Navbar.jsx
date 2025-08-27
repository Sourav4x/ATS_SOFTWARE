import React from "react";
import { Link } from "react-router-dom"; 

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <img
            src="image.png"
            alt="Logo"
            className="h-8 w-8"
          />
          <span className="text-xl font-bold">Resume Matcher</span>
        </div>
         <div className="hidden md:flex flex-grow justify-center space-x-6">
          <Link to="/" className="hover:text-blue-400">Home</Link>
          <Link to="/about" className="hover:text-blue-400">About</Link>
          <Link to="/contact" className="hover:text-blue-400">Contact</Link>
        </div>

      
        
      </div>
    </nav>
  );
};

export default Navbar;
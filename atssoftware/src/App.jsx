

import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import clsx from "clsx";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home"; 
import About from "./components/About"; 
import Contact from "./components/Contact";
const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-gray-950">
      
        <Navbar />

        <div
          className={clsx(
            "min-h-screen flex flex-col transition-colors duration-300",
            darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
          )}
        >
        
          <Routes>
            <Route
              path="/"
              element={<Home darkMode={darkMode} setDarkMode={setDarkMode} />}
            />
            <Route
              path="/about"
              element={<About darkMode={darkMode} />}
            />
        
            <Route
              path="/contact"
              element={<Contact darkMode={darkMode} />}
            />
          </Routes>
          
      
          <Footer darkMode={darkMode} />
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
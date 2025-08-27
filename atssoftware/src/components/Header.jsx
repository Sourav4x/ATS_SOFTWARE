import React from "react";
import Button from "./components/Button"; 
import { Sun, Moon } from "lucide-react";

const Header = ({ darkMode, setDarkMode, onLogin, onRegister }) => {
  return (
    <header
      className={`flex items-center justify-between px-8 py-6 border-b ${
        darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
      }`}
    >
      <h1 className="text-3xl font-bold">Resume Matcher</h1>
      <div className="flex items-center gap-2">
        <Button variant="outline" onClick={onLogin}>
          Login
        </Button>
        <Button onClick={onRegister}>Register</Button>
        <Button variant="ghost" size="icon" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </Button>
      </div>
    </header>
  );
};

export default Header;

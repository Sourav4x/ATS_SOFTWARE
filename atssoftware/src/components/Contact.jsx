import React from "react";
import clsx from "clsx";
import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";

const Contact = ({ darkMode }) => {
  return (
    <div
      id="contact"
      className={clsx(
        "py-20 transition-colors duration-300",
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      )}
    >
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-10">Contact Us</h2>
        <div className={clsx(
          "p-8 rounded-2xl shadow-lg border mb-10",
          darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
        )}>
          <h3 className="text-2xl font-semibold flex items-center mb-4">
            <MapPin className="mr-2 text-blue-500" />
            SHA Infotech Pvt. Ltd.
          </h3>
          <ul className="space-y-3">
            <li className="flex items-center">
              <Mail className="w-5 h-5 mr-3 text-gray-500" />
              <a href="mailto:contact@sha-infotech.com" className="hover:underline">
                contact@sha-infotech.com
              </a>
            </li>
            <li className="flex items-center">
              <Phone className="w-5 h-5 mr-3 text-gray-500" />
              <a href="tel" className="hover:underline">
                +033 4603 8061, +91 9073107242 , +91 9038220812
              </a>
            </li>
            <li className="flex items-center">
              <MapPin className="w-5 h-5 mr-3 text-gray-500" />
              <span>
                SIDCO GLOBAL TOWER 1502 CN 8/2 Sector V Salt lake Kolkata 700091
              </span>
            </li>
          </ul>
        </div>
        
        
        <h3 className="text-3xl font-bold text-center mb-6">Developer</h3>

        <div className="grid md:grid-cols-2 gap-10">
          <div className={clsx(
            "p-8 rounded-2xl shadow-lg border",
            darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
          )}>
            <h3 className="text-2xl font-semibold flex items-center mb-4">
              <Linkedin className="mr-2 text-blue-500" />
              Sourav Paul
            </h3>
            <div><b>Full Stack Engineer Intern</b></div>
            <ul className="space-y-3 mt-4">
              <li className="flex items-center">
                <Linkedin className="w-5 h-5 mr-3 text-gray-500" />
                <a href="http://linkedin.com/in/souravcs4" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  LinkedIn
                </a>
              </li>
              <li className="flex items-center">
                <Github className="w-5 h-5 mr-3 text-gray-500" />
                <a href="https://github.com/Sourav4x" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  GitHub
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-gray-500" />
                <a href="mailto:paulsourav7005@gmail.com" className="hover:underline">
                  paulsourav7005@gmail.com
                </a>
              </li>
            </ul>
          </div>

        
          <div className={clsx(
            "p-8 rounded-2xl shadow-lg border",
            darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
          )}>
            <h3 className="text-2xl font-semibold flex items-center mb-4">
              <Linkedin className="mr-2 text-blue-500" />
              Soham Ganguly
            </h3>
            <div><b>AI/ML NLP Intern </b></div>
            <ul className="space-y-3 mt-4">
              <li className="flex items-center">
                <Linkedin className="w-5 h-5 mr-3 text-gray-500" />
                <a href="https://www.linkedin.com/in/soham-ganguly-9a82bb279/" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  LinkedIn
                </a>
              </li>
              <li className="flex items-center">
                <Github className="w-5 h-5 mr-3 text-gray-500" />
                <a href="https://github.com/Soham550" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  GitHub
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-gray-500" />
                <a href="mailto:soham.ganguly1110@gmail.com" className="hover:underline">
                  soham.ganguly1110@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
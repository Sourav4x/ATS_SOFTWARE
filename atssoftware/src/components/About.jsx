
import React from "react";
import clsx from "clsx";

const About = ({ darkMode }) => {
  return (
    <div
      id="about"
      className={clsx(
        "py-20 transition-colors duration-300",
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      )}
    >
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-6">About Resume Matcher</h2>
        <p className="text-center text-lg mb-4">
          At **SHA Infotech**, we believe that every job seeker deserves a fair chance to land their dream job. We created **Resume Matcher** to solve a common problem: tailoring your resume for every single job application.
        </p>
        <p className="text-center text-lg mb-4">
          In today's competitive job market, companies often use automated systems to scan resumes for keywords and specific skills. If your resume doesn't align with the job description, it might never even be seen by a human recruiter.
        </p>
        <p className="text-center text-lg">
          Our tool is designed to act as your personal assistant, helping you optimize your resume to pass these automated screenings and catch the eye of hiring managers. We provide a detailed analysis, highlighting what's a great fit and what you can improve.
        </p>
      </div>
    </div>
  );
};

export default About;
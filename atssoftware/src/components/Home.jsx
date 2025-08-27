import React, { useState } from "react";
import Button from "./ui/Button";
import Input from "./ui/Input";
import Textarea from "./ui/Textarea";
import { Sun, Moon } from "lucide-react";
import clsx from "clsx";
import AnalysisResult from "./AnalysisResult";

const Home = ({ darkMode, setDarkMode }) => {
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [uploadType, setUploadType] = useState("text");
  const [result, setResult] = useState(null);

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.size <= 5 * 1024 * 1024) {
      setResumeFile(file);
    } else {
      alert("File must be less than 5MB");
    }
  };


  const handleJobDescriptionUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      setJobDescription(reader.result);
    };
    reader.readAsText(file);
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resumeFile) {
      alert("Please upload a resume.");
      return;
    }

    if (!jobDescription) {
      alert("Please provide a job description.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("resume", resumeFile);
      formData.append("jd_text", jobDescription);

      const res = await fetch("http://localhost:5000/api/score", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
    throw new Error(`Server error: ${res.status}`);
}

      const data = await res.json();
      console.log("Response:", data);

      setResult({
        score: data.ATS_Score,
        matched: data["Matched Keywords"],
        missing: data["Missing Keywords"],
        projects: data.Projects,
        experience: data.Experience,
        extractedText: data.AI_Resume,
      });
    } catch (err) {
      console.error("Error submitting form:", err);
      alert("Failed to analyze resume. Check console for details.");
    }
  };

  return (
    <div className="flex-grow max-w-xl mx-auto py-10 px-6 w-full">
      <div
        className={clsx(
          "rounded-2xl shadow-xl p-6 space-y-6",
          darkMode ? "bg-gray-800" : "bg-white"
        )}
      >
    
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Resume Matcher</h1>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>
        </div>

        {result && <AnalysisResult result={result} darkMode={darkMode} />}
        <div>
          <label className="block font-medium mb-1">
            Upload Resume (PDF, ≤5MB)
          </label>
          <Input
            type="file"
            accept=".pdf,.docx"
            onChange={handleResumeUpload} 
          />
        </div>


        <div>
          <label className="block font-medium mb-1">Job Description</label>
          <div className="flex space-x-2 mb-2">
            <Button
              onClick={() => setUploadType("text")}
              variant={uploadType === "text" ? "default" : "outline"}
            >
              Paste Text
            </Button>
          </div>
          {uploadType === "text" ? (
            <Textarea
              rows={6}
              placeholder="Paste job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className={clsx(
                "w-full p-2 rounded border",
                darkMode
                  ? "bg-gray-700 border-gray-600 text-white placeholder-gray-300"
                  : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
              )}
            />

          ) : (
            <Input
              type="file"
              accept=".txt"
              onChange={handleJobDescriptionUpload}
            />
          )}
        </div>

        {/* Submit */}
        <Button
          className="w-full text-lg font-semibold py-6"
          onClick={handleSubmit}
        >
          Submit for Analysis
        </Button>
      </div>
    </div>
  );
};

export default Home;
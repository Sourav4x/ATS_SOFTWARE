import React, { useState } from "react";
import Button from "./components/ui/Button";
import Input from "./components/ui/Input";
import Textarea from "./components/ui/Textarea";

const ResumeForm = ({ darkMode }) => {
  const [role, setRole] = useState("student");
  const [uploadType, setUploadType] = useState("text");
  const [jobDescription, setJobDescription] = useState("");
  const [score, setScore] = useState(null); // ✅ State for ATS score

  const handleResumeUpload = (e) => {
    console.log("Resume file:", e.target.files[0]);
  };

  const handleJobDescriptionUpload = (e) => {
    console.log("Job description file:", e.target.files[0]);
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  console.log("Submitting...");

  const formData = new FormData();
  formData.append("jobDescription", jobDescription);

  // ✅ Instead of querySelector, use the state file directly
  const resumeFile = document.querySelector('input[type="file"]')?.files?.[0];
  if (resumeFile) {
    formData.append("resume", resumeFile);
  }

  try {
    const res = await fetch("http://localhost:5000/api/score", {
      method: "POST",
      body: formData,  // ✅ send FormData, not JSON
    });

    const data = await res.json();
    console.log("Response from backend:", data);
    setScore(data.score);
  } catch (err) {
    console.error("Error fetching score:", err);
  }
};


  return (
    <main className="flex-1 px-8 py-10 space-y-8">
      {/* Role */}
      <div>
        <label className="block font-medium mb-1">Role</label>
        <select
          className={`w-full p-2 rounded border ${
            darkMode
              ? "bg-gray-700 border-gray-600 text-white"
              : "bg-white border-gray-300"
          }`}
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="student">Student</option>
          <option value="recruiter">Recruiter</option>
        </select>
      </div>

      {/* Resume Upload */}
      <div>
        <label className="block font-medium mb-1">
          Upload Resume (PDF/DOCX, ≤5MB)
        </label>
        <Input type="file" accept=".pdf,.docx" onChange={handleResumeUpload} />
      </div>

      {/* Job Description */}
      <div>
        <label className="block font-medium mb-1">Job Description</label>
        <div className="flex space-x-2 mb-2">
          <Button
            onClick={() => setUploadType("text")}
            variant={uploadType === "text" ? "default" : "outline"}
          >
            Paste Text
          </Button>
          <Button
            onClick={() => setUploadType("file")}
            variant={uploadType === "file" ? "default" : "outline"}
          >
            Upload File
          </Button>
        </div>
        {uploadType === "text" ? (
          <Textarea
            rows={8}
            placeholder="Paste job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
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

      {/* ✅ ATS Score Display */}
      {score !== null && (
        <div className="p-4 rounded-lg shadow-md bg-gray-800 text-white text-center">
          <h3 className="text-xl font-bold">ATS Score</h3>
          <p className="text-3xl font-extrabold text-green-400">{score}/100</p>
        </div>
      )}
    </main>
  );
};

export default ResumeForm;

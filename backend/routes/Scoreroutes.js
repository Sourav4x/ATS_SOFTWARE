
import express from "express";
import multer from "multer";
import fs from "fs";
import pdfParse from "pdf-parse";   
import mammoth from "mammoth";      
import { generateATSScore } from "../services/atsservice.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("resume"), async (req, res) => {
  try {
    const { jobDescription } = req.body;
    const file = req.file;

    if (!file || !jobDescription) {
      return res.status(400).json({ error: "Missing resume file or job description" });
    }

    let resumeText = "";

    if (file.mimetype === "application/pdf") {
      const dataBuffer = fs.readFileSync(file.path);
      const data = await pdfParse(dataBuffer);
      resumeText = data.text;
    } else if (file.mimetype ===
               "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
      const result = await mammoth.extractRawText({ path: file.path });
      resumeText = result.value;
    } else {
      return res.status(400).json({ error: "Unsupported file type" });
    }

    
    const score = generateATSScore(resumeText, jobDescription);

    res.json({ score });

  
    fs.unlinkSync(file.path);

  } catch (err) {
    console.error("Error processing resume:", err);
    res.status(500).json({ error: "Failed to analyze resume" });
  }
});

export default router;

import express from "express";
import { generateATSScore } from "../services/atsservice.js";

const router = express.Router();
router.post("/score", (req, res) => {
  try {
    const { resumeText, jobDescription } = req.body;

    
    const score = generateATSScore(resumeText, jobDescription);

    res.json({
      success: true,
      score,
      message: "ATS score generated successfully",
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;

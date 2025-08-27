// services/atsService.js

// simple dummy ATS scoring (replace later with ML model call)
export function generateATSScore(resumeText, jobDescription) {
  if (!resumeText || !jobDescription) {
    return Math.floor(Math.random() * (70 - 40 + 1)) + 40; // fallback score
  }

  // naive keyword matching (demo logic)
  const resumeWords = resumeText.toLowerCase().split(/\s+/);
  const jdWords = jobDescription.toLowerCase().split(/\s+/);

  let matches = resumeWords.filter((word) => jdWords.includes(word));
  let score = Math.min(100, matches.length * 2); // max 100

  return score || Math.floor(Math.random() * (60 - 30 + 1)) + 30;
}

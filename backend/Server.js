/*const express = require("express");
const multer = require("multer");
const { spawn } = require("child_process");
const cors = require("cors");
const app = express();
const upload = multer({ dest: "uploads/" });
app.use(cors());
app.post("/api/score", upload.single("resume"), (req, res) => {
  const resumePath = req.file.path;
const jobDescription = req.body.jd_text;

  const python = spawn("python", ["ats.py", resumePath, jobDescription]);
python.stderr.on("data", (data) => {
  console.error("Python error:", data.toString());
  errorOutput += data.toString();
});

  let data = "";
  python.stdout.on("data", (chunk) => {
    data += chunk.toString();
  });

  python.stderr.on("data", (err) => {
    console.error(`Error: ${err}`);
  });

  python.on("close", (code) => {
    try {
      res.json(JSON.parse(data));
    } catch (e) {
      res.status(500).json({ error: "Error parsing ATS result" });
    }
  });
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
*/
// C:\Users\KIIT\OneDrive\Desktop\ATS\backend\server.js

// C:\Users\KIIT\OneDrive\Desktop\ATS\backend\server.js

/*const express = require("express");
const multer = require("multer");
const { spawn } = require("child_process");
const cors = require("cors");
const app = express();
const upload = multer({ dest: "uploads/" });

app.use(cors());

app.post("/api/score", upload.single("resume"), (req, res) => {
    const resumePath = req.file.path;
    const jobDescription = req.body.jd_text;

    // Initialize the errorOutput variable before using it
    let errorOutput = "";
    let data = "";

    const python = spawn("python", ["ats.py", resumePath, jobDescription]);
    
    // Listen for data from the Python script's stdout
    python.stdout.on("data", (chunk) => {
        data += chunk.toString();
    });

    // Listen for errors from the Python script's stderr
    python.stderr.on("data", (err) => {
        console.error("Python error:", err.toString());
        errorOutput += err.toString();
    });

    // Handle the process closing
    python.on("close", (code) => {
        if (code !== 0) {
            console.error(`Python process exited with code ${code}`);
            return res.status(500).json({ error: "Analysis failed", details: errorOutput });
        }
        try {
            res.json(JSON.parse(data));
        } catch (e) {
            console.error(`Error parsing ATS result: ${e}`);
            console.error("Received data:", data);
            res.status(500).json({ error: "Error parsing ATS result" });
        }
    });
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));*/

// server.js

// ... (your existing imports)
const express = require("express");
const multer = require("multer");
const { spawn } = require("child_process");
const cors = require("cors");
const path = require("path");

const app = express();
const port = 5000;

// Configure disk storage to retain the original file extension
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    // Append the original file extension to the new filename
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

app.use(cors());

app.post("/api/score", upload.single("resume"), (req, res) => {
  if (!req.file) {
      return res.status(400).json({ error: "No file uploaded." });
  }

  const resumePath = req.file.path;
  const jobDescription = req.body.jd_text;
  
  let errorOutput = "";
  let data = "";

  const python = spawn("python", ["ats.py", resumePath, jobDescription]);

  python.stdout.on("data", (chunk) => {
    data += chunk.toString();
  });

  python.stderr.on("data", (err) => {
    console.error("Python error:", err.toString());
    errorOutput += err.toString();
  });

  python.on("close", (code) => {
    if (code !== 0) {
      console.error(`Python process exited with code ${code}`);
      return res.status(500).json({ error: "Analysis failed", details: errorOutput });
    }
    try {
      res.json(JSON.parse(data));
    } catch (e) {
      console.error(`Error parsing ATS result: ${e}`);
      console.error("Received data:", data);
      res.status(500).json({ error: "Error parsing ATS result" });
    }
  });
});

app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
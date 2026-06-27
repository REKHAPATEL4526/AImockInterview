const express = require("express");
const router = express.Router();
const multer = require("multer");

const upload = multer({ storage: multer.memoryStorage() });

router.post("/upload", upload.single("resume"), (req, res) => {
  try {
    console.log("🔥 Upload API HIT");

    console.log("FILE:", req.file);

    if (!req.file) {
      return res.status(400).json({
        message: "No file received from frontend",
      });
    }

    return res.json({
      text: `
Resume uploaded successfully ✔

File Name: ${req.file.originalname}

Skills detected:
- React
- Node.js
- JavaScript
- MongoDB

Projects:
- AI Mock Interview App
- Full Stack Web App
      `,
    });
  } catch (err) {
    console.log("UPLOAD ERROR:", err);
    return res.status(500).json({
      message: "Server error in upload",
    });
  }
});

module.exports = router;
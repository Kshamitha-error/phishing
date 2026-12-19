
const express = require("express");
const router = express.Router();

const Scan = require("../models/Scan");
const predict = require("../services/classifier");

const validPlatforms = [
  "SMS",
  "Email",
  "WhatsApp",
  "Website"
];

router.post("/analyze", async (req, res) => {
  try {
    // Validate request body
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({
        message: "Invalid request body"
      });
    }

    const { platform, content } = req.body;

    if (!validPlatforms.includes(platform)) {
      return res.status(400).json({
        message: "Invalid platform"
      });
    }

    if (
      typeof content !== "string" ||
      !content.trim() ||
      content.length > 10000
    ) {
      return res.status(400).json({
        message: "Enter valid content. Maximum length is 10000 characters."
      });
    }

    // Validate website URLs
    if (platform === "Website") {
      try {
        const parsedURL = new URL(content.trim());

        if (
          !["http:", "https:"].includes(parsedURL.protocol) ||
          !parsedURL.hostname.includes(".") ||
          parsedURL.username ||
          parsedURL.password
        ) {
          throw new Error("Invalid URL");
        }
      } catch {
        return res.status(400).json({
          message: "Enter a valid website URL starting with http:// or https://"
        });
      }
    }

    // Run classifier
    const prediction = predict(content);

    // Identify basic indicators
    const indicators = [];

    const suspiciousWords = [
      "urgent",
      "verify",
      "password",
      "prize",
      "suspended",
      "claim",
      "reward",
      "bank"
    ];

    const lowerContent = content.toLowerCase();

    suspiciousWords.forEach((word) => {
      const regex = new RegExp(`\\b${word}\\b`, "i");

      if (regex.test(lowerContent)) {
        indicators.push(`Suspicious keyword detected: ${word}`);
      }
    });

    if (/https?:\/\/|www\./i.test(content)) {
      indicators.push("Contains a website link");
    }

    // Save scan to MongoDB
    const scan = await Scan.create({
      platform,
      content: content.trim(),
      result: prediction.result,
      riskScore: prediction.riskScore,
      indicators
    });

    return res.status(201).json({
      message: "Analysis completed",
      scan
    });

  } catch (error) {
    console.error("Scan Analysis Error:", error.message);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Invalid scan data"
      });
    }

    if (error.name === "MongoServerError") {
      return res.status(503).json({
        message: "Database service is currently unavailable"
      });
    }

    return res.status(500).json({
      message: "Server error during analysis"
    });
  }
});

// History endpoint retained, but no history is displayed in the frontend.
router.get("/history", async (req, res) => {
  try {
    const scans = await Scan.find()
      .select("-content")
      .sort({ createdAt: -1 })
      .limit(50);

    return res.status(200).json(scans);

  } catch (error) {
    console.error("Scan History Error:", error.message);

    return res.status(500).json({
      message: "Unable to retrieve scan history"
    });
  }
});

module.exports = router;

const mongoose = require("mongoose");

const scanSchema = new mongoose.Schema(
  {
    platform: {
      type: String,
      enum: ["SMS", "Email", "WhatsApp", "Website"],
      required: true
    },

    content: {
      type: String,
      required: true,
      maxlength: 10000
    },

    result: {
      type: String,
      enum: ["Phishing", "Legitimate", "Suspicious"],
      required: true
    },

    riskScore: {
      type: Number,
      min: 0,
      max: 100,
      required: true
    },

    indicators: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Scan", scanSchema);

const express = require("express");
const router = express.Router();

const XON_API =
  "https://api.xposedornot.com/v1/breach-analytics";

router.post("/check", async (req, res) => {
  try {
    const { email } = req.body;

    if (
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      email.trim().length > 254
    ) {
      return res.status(400).json({
        message: "Please enter a valid email address."
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    const url = `${XON_API}?email=${encodeURIComponent(cleanEmail)}`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "User-Agent": "PhishGuard/1.0"
      },
      signal: AbortSignal.timeout(15000)
    });

    if (response.status === 429) {
      return res.status(429).json({
        message:
          "The free breach-check limit has been reached. Please try again later."
      });
    }

    if (!response.ok) {
      return res.status(502).json({
        message:
          "The breach-check service is temporarily unavailable."
      });
    }

    const data = await response.json();

    const breachDetails =
      data?.ExposedBreaches?.breaches_details || [];

    const breaches = breachDetails.map((item) => ({
      name: item.breach || "Unknown breach",
      title: item.breach || "Unknown breach",
      domain: item.domain || "",
      breachDate: item.xposed_date || "",
      dataClasses: item.xposed_data
        ? item.xposed_data.split(";").map((value) => value.trim())
        : [],
      isVerified:
        String(item.verified).toLowerCase() === "yes",
      description: item.details || "",
      reference: item.references || ""
    }));

    if (breaches.length === 0) {
      return res.status(200).json({
        status: "not_found",
        breachCount: 0,
        breaches: [],
        message:
          "No matching breach records were found in the XposedOrNot database."
      });
    }

    return res.status(200).json({
      status: "found",
      breachCount: breaches.length,
      breaches,
      message: "Breach records were found for this address."
    });

  } catch (error) {
    console.error("XposedOrNot lookup error:", error.message);

    if (
      error.name === "TimeoutError" ||
      error.name === "AbortError"
    ) {
      return res.status(504).json({
        message: "The breach-check service took too long to respond."
      });
    }

    return res.status(500).json({
      message: "Unable to complete the email breach check."
    });
  }
});

module.exports = router;

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const scanRoutes = require("./routes/scanRoutes");
const breachRoutes = require("./routes/breachRoutes");

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json({ limit: "20kb" }));

app.get("/", (req, res) => {
  res.send("Phishing Detection API is Running");
});

app.use("/api/scans", scanRoutes);
app.use("/api/breaches", breachRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
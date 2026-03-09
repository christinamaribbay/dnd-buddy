const express = require("express");
const cors = require("cors");
const axios = require("axios");


const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "Server is alive" });
});

app.get("/ai-health", async (req, res) => {
  try {
    const response = await axios.get("http://localhost:8000/health");
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "AI engine not reachable" });
  }
});


const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Mux from "@mux/mux-node";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Initialize Mux
const { Data } = new Mux({
  tokenId: process.env.MUX_TOKEN_ID,
  tokenSecret: process.env.MUX_TOKEN_SECRET,
});

// ✅ Endpoint to send env key to frontend
app.get("/api/mux/env", (req, res) => {
  res.json({ env_key: process.env.MUX_ENV_KEY });
});

// ✅ Analytics: Get all views
app.get("/api/mux/views", async (req, res) => {
  try {
    const views = await Data.Views.list({
      limit: 10, // get 10 most recent views
    });
    res.json(views);
  } catch (err) {
    console.error("Error fetching Mux views:", err);
    res.status(500).json({ error: "Failed to fetch Mux analytics" });
  }
});

// ✅ Analytics: Get specific user's watch data
app.get("/api/mux/views/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;
    const views = await Data.Views.list({
      limit: 20,
      viewer_id: userId, // filter by user
    });
    res.json(views);
  } catch (err) {
    console.error("Error fetching user views:", err);
    res.status(500).json({ error: "Failed to fetch user analytics" });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`🚀 Server running on port ${process.env.PORT || 3000}`);
});

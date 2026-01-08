import Mux from "@mux/mux-node";
import dotenv from "dotenv";
dotenv.config();

// Initialize Mux SDK
const muxClient = new Mux({
  tokenId: process.env.MUX_TOKEN_ID,
  tokenSecret: process.env.MUX_TOKEN_SECRET,
});

const { Data } = muxClient;

// Get Mux Environment Key
export function getMuxEnvKey() {
  return process.env.MUX_ENV_KEY;
}

// Fetch analytics data for a specific video
export async function getMuxAnalytics(videoId) {
  try {
    const response = await Data.Views.list({
      filters: [`video_id:eq:${videoId}`],
      limit: 10,
    });
    return response;
  } catch (error) {
    console.error("❌ Error fetching analytics:", error);
    throw error;
  }
}

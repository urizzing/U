import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";

const app = express();
const PORT = 5000;

app.use(cors());

// helper untuk load JSON
const loadJSON = (filename) => {
  const filePath = path.join(process.cwd(), "server", "data", filename);
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
};

// endpoint dummy Shopee
app.get("/api/shopee", (req, res) => {
  const data = loadJSON("shopee.json");
  res.json(data);
});

// endpoint dummy TikTok
app.get("/api/tiktok", (req, res) => {
  const data = loadJSON("tiktok.json");
  res.json(data);
});

// endpoint dummy Instagram
app.get("/api/instagram", (req, res) => {
  const data = loadJSON("instagram.json");
  res.json(data);
});

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});

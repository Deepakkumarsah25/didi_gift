// ================== IMPORTS ==================
import express from "express";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

// ================== CONFIG ==================
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ================== APP INIT ==================
const app = express();
const PORT = process.env.PORT || 5000;

// ================== MIDDLEWARE ==================
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Public folder (CSS, JS, Images)
app.use(express.static(path.join(__dirname, "public")));

// ================== VIEW ENGINE ==================
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ================== ROUTES ==================

// Home
app.get("/", (req, res) => {
  res.render("index");
});

// About
app.get("/journey", (req, res) => {
  res.render("journey");
});

// Contact
app.get("/gift", (req, res) => {
  res.render("gift");
});

app.get("/memories", (req, res) => {
  res.render("memories");
});
app.get("/promise", (req, res) => {
  res.render("feedback");
});

// ================== 404 HANDLER ==================
app.use((req, res) => {
  res.status(404).send("❌ Page Not Found");
});

// ================== SERVER START ==================
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

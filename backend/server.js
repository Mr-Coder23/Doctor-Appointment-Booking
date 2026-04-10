import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import adminRoute from "./routes/adminRoute.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Static folder for local uploads
app.use("/images", express.static("uploads"));

// Routes mounted with prefix /api/admin
app.use("/api/admin", adminRoute);

// Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ DB Error:", err));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

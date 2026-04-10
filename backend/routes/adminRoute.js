import express from "express";
import multer from "multer";
import { loginAdmin, addDoctor, getAllDoctors } from "../controllers/adminController.js";
import authAdmin from "../middlewares/authAdmin.js";

const router = express.Router();

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// Public login route - no auth needed
router.post("/login", loginAdmin);

// Protected routes with authAdmin middleware
router.get("/all-doctors", authAdmin, getAllDoctors);
router.post("/all-doctors", authAdmin, upload.single("image"), addDoctor);

export default router;

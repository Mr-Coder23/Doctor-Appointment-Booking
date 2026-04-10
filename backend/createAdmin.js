import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import Admin from "./models/adminModel.js";

dotenv.config();

const createAdmin = async () => {
  await mongoose.connect(process.env.MONGODB_URI);

  const email = process.env.Admin_Email;
  const plainPassword = "yourStrongPasswordHere";

  const hashedPassword = await bcrypt.hash(plainPassword, 10);

  const adminExists = await Admin.findOne({ email });
  if (adminExists) {
    console.log("Admin already exists");
    process.exit();
  }

  const admin = new Admin({ email, password: hashedPassword });
  await admin.save();
  console.log("Admin user created");
  process.exit();
};

createAdmin();

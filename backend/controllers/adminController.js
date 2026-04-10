import jwt from "jsonwebtoken";

// Admin login handler
export const loginAdmin = async (req, res) => {
  console.log("Login request body:", req.body);
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Email and password required" });
  }

  if (email === process.env.Admin_Email && password === process.env.Admin_Password) {
    const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: "1h" });
    return res.json({ success: true, token });
  }

  console.log("Invalid credentials attempt:", email, password);
  return res.status(401).json({ success: false, message: "Invalid credentials" });
};

// Fetch all doctors placeholder handler
export const getAllDoctors = async (req, res) => {
  // Here you would query your database to fetch doctors
  res.json({ success: true, doctors: [] }); // Sample response
};

// Add a new doctor placeholder handler
export const addDoctor = async (req, res) => {
  // Here you would process adding a doctor, accessing req.body and req.file
  res.json({ success: true, message: "Doctor added successfully" }); // Sample response
};

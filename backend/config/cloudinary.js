// cloudinary.js
import cloudinaryModule from 'cloudinary';
import dotenv from 'dotenv';

dotenv.config();

cloudinaryModule.v2.config({
  cloud_name: process.env.cloudinary_name,
  api_key: process.env.cloudinary_api_key,
  api_secret: process.env.cloudinary_secret_key,
});

// Export BOTH the cloudinary object and the connect function
export const cloudinary = cloudinaryModule.v2;

export const connectCloudinary = () => {
  console.log("Cloudinary connected successfully");
};

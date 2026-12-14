import { v2 as cloudinary } from 'cloudinary';
import 'dotenv/config';

const hasCloudinary = Boolean(
  process.env.CLOUDINARY_NAME &&
  process.env.CLOUDINARY_KEY &&
  process.env.CLOUDINARY_SECRET
);

if (hasCloudinary) {
  console.log(`☁️ Cloudinary configured: ${process.env.CLOUDINARY_NAME}`);
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_KEY,
    api_secret: process.env.CLOUDINARY_SECRET
  });
} else {
  console.log('ℹ️ Cloudinary not configured — using local uploads/ storage.');
}

export default cloudinary;

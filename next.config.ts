/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'picsum.photos',           // For placeholder images
      'res.cloudinary.com',      // For your Cloudinary uploads
     "static.vecteezy.com", // add all external hosts here// add more hosts if needed
    ],
  },
};

module.exports = nextConfig;

/** @type {import('next').NextConfig} */

// When deploying to GitHub Pages (project site at /Yusra), set BASE_PATH=/Yusra.
// For Vercel or local dev, leave it empty.
const basePath = process.env.BASE_PATH || "";

const nextConfig = {
  output: "export", // static HTML export (works on GitHub Pages)
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: {
    unoptimized: true, // required for static export; remote images load directly
  },
};

export default nextConfig;

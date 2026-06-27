import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  
  // below line for other hosting rather than vercel when use npm run build command
  output: "export",

  // if host on vercel remove below code 
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

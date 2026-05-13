import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      afterFiles: [
        // Backend API routes - spesifik olarak yönlendir
        {
          source: "/api/boards/:path*",
          destination: "http://localhost:5000/api/boards/:path*",
        },
        {
          source: "/api/columns/:path*",
          destination: "http://localhost:5000/api/columns/:path*",
        },
        {
          source: "/api/tasks/:path*",
          destination: "http://localhost:5000/api/tasks/:path*",
        },
        {
          source: "/api/auth/login",
          destination: "http://localhost:5000/api/auth/login",
        },
        {
          source: "/api/auth/register",
          destination: "http://localhost:5000/api/auth/register",
        },
        // NextAuth route'ları burada BIRAKILİYOR (Next.js handle ediyor)
      ],
    };
  },
};

export default nextConfig;

import axios from "axios";
import { getSession } from "next-auth/react";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000",
});

api.interceptors.request.use(async (config) => {
  try {
    const session = await getSession();

    if (session?.user && (session.user as any)?.accessToken) {
      config.headers.Authorization = `Bearer ${(session.user as any).accessToken}`;
      return config;
    }
  } catch (error) {
    // Session alınamazsa fallback localStorage'ı dene
  }

  //  localStorage'dan token'ı al
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});

export default api;

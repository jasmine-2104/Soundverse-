import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/health": "http://localhost:3001",
      "/playlist": "http://localhost:3001",
      "/user": "http://localhost:3001"
    }
  }
});


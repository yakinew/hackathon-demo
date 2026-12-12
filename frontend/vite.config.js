import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // In dev, Vite serves the UI with hot reload and forwards /api to FastAPI.
    proxy: {
      "/api": "http://localhost:8000",
    },
  },
});

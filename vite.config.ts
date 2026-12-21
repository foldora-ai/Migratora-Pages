import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "node:path";
export default defineConfig({
  plugins: [react()],
  server: { host: "127.0.0.1", port: 8090 },
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  build: { sourcemap: false, rollupOptions: { output: { manualChunks: {
    react: ["react", "react-dom", "react-router-dom", "react-helmet-async"],
    animation: ["framer-motion"],
  } } } },
});

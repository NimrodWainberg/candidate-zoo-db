import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import path from "path";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());

  return {
    plugins: [svgr(), react()],
    resolve: {
      alias: {
        "@shared": path.resolve(process.cwd(), "../shared/types"),
        "@api": path.resolve(process.cwd(), "./src/api/api"),
      },
    },
    server: {
      host: "localhost",
      port: 3001,
      proxy: {
        "/api": {
          target: env.VITE_API_URL || "http://localhost:3000",
          changeOrigin: true,
        },
      },
    },
  };
});

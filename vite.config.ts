import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// The `server` block is required for ooda cloud dev environments: bind 0.0.0.0:8080,
// allow the loader's proxied host, and point HMR at the wss edge on 443.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: "0.0.0.0",
    port: 8080,
    allowedHosts: true,
    hmr: {
      protocol: "wss",
      clientPort: 443,
    },
  },
});

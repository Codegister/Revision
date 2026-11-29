import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The preview host is supplied per-machine (it changes after a restore), so it is
// read from the environment rather than hard-coded. Unset, only localhost is allowed.
const allowedHosts = (process.env.PREVIEW_ALLOWED_HOSTS || "")
  .split(",")
  .map((h) => h.trim())
  .filter(Boolean);

export default defineConfig({
  plugins: [react()],
  // A GitHub project site is served from /<repo>/, so the production build needs
  // that base. Local dev and preview stay at the root.
  base: process.env.GITHUB_PAGES ? "/Revision/" : "/",
  server: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
    allowedHosts,
  },
  preview: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
  },
});

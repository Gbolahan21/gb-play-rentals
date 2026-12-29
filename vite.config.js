import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Change the base to '/' when deploying to a custom domain/root domain.
export default defineConfig({
  server: {
    hmr: true,
    open: true,
  },
  plugins: [react()],
  base: "/gb-play-rentals/",
});

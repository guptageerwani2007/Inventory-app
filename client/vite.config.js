import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// Tailwind ka plugin import kar rahe hain
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // react ke saath tailwind bhi chalu
  plugins: [react(), tailwindcss()],
});
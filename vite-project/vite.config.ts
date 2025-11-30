import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // დარწმუნდით, რომ სერვერი ხელმისაწვდომია გარედან
    watch: {
      usePolling: true, // <-- ეს არის გამოსავალი!
      interval: 100, // გამოკითხვა ყოველ 100 მილიწამში
    },
  },
});

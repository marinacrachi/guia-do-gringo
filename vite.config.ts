/// <reference types="vitest/config" />
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    env: { TZ: "America/Vancouver" }, // same timezone on any machine/CI
    unstubGlobals: true, // undo vi.stubGlobal after each test
  },
});

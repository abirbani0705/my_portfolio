import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  assetsInclude: ["**/*.MOV", "**/*.mov", "**/*.MP4", "**/*.mp4", "**/*.PNG", "**/*.png"],
  server: {
    watch: {
      // Prevent Windows EBUSY file-watcher crashes when copying large media files into screenshots_vds
      ignored: ["**/screenshots_vds/**"],
    },
  },
});

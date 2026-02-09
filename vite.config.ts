import { unstable_reactRouterRSC } from "@react-router/dev/vite"; import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tailwindcss(), unstable_reactRouterRSC(), tsconfigPaths()],
});

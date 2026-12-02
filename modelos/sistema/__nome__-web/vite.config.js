import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Em desenvolvimento, /api vai para a API (porta 4000), mantendo o endereço acessado.
export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/api": { target: "http://localhost:4000", xfwd: true } } },
});

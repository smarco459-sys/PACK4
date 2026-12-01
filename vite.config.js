import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  envPrefix: ["VITE_", "NEXT_PUBLIC_"],
  server: {
    allowedHosts: ["sb-7ljh9xgvh4mg.vercel.run", "sb-11ulr6n1rlze.vercel.run", "sb-44ezgthppdz2.vercel.run"],
  },
});

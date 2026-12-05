import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ command }) => ({
	plugins: [react()],
	base: command === "serve" ? "/" : "/joke-project/",
	build: {
		outDir: "docs", // Carpeta de salida configurada como 'docs'
	},
}));

import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
	plugins: [react()],
	base: "/joke-project/", // Reemplaza 'lol-generator' con el nombre de tu repositorio
	build: {
		outDir: "docs", // Carpeta de salida configurada como 'docs'
	},
});

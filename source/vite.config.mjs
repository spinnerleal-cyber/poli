import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
export default defineConfig({base:"/poli/",plugins:[react()],build:{rollupOptions:{input:{main:path.resolve("index.html"),admin:path.resolve("painel/index.html")}}}});

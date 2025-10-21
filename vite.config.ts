import { defineConfig } from 'vite';
import react_swc from "@vitejs/plugin-react-swc";

export default defineConfig({
   root: "./frontend",
   server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true, // Ensure the request appears to come from the frontend server
        rewrite: (path) => path.replace(/^\/api/, ''), // Optional: Remove '/api' prefix
      },
    },
  },
  plugins: [react_swc()],
});

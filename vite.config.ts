import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Serves the Vercel functions in /api during `npm run dev`, so live stats work
// locally too. In production Vercel runs api/*.js directly.
function devApi(): Plugin {
  return {
    name: 'dev-api',
    configureServer(server) {
      for (const name of ['leetcode', 'github']) {
        server.middlewares.use(`/api/${name}`, async (req, res) => {
          const mod = await server.ssrLoadModule(`/api/${name}.js`);
          await mod.default(req, res);
        });
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), devApi()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});

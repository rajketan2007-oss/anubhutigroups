import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function clientLogosManifestPlugin() {
  const virtualModuleId = 'virtual:client-logos';
  const resolvedVirtualModuleId = '\0' + virtualModuleId;
  const clientsDir = path.resolve(__dirname, 'public/assets/clients');

  const getAvailableLogos = () => {
    try {
      if (!fs.existsSync(clientsDir)) return [];
      return fs
        .readdirSync(clientsDir)
        .filter((file) => /\.(png|jpe?g|webp|svg|avif)$/i.test(file))
        .map((file) => `/assets/clients/${file}`);
    } catch {
      return [];
    }
  };

  return {
    name: 'client-logos-manifest',
    resolveId(id) {
      if (id === virtualModuleId) return resolvedVirtualModuleId;
      return null;
    },
    load(id) {
      if (id === resolvedVirtualModuleId) {
        return `export const availableClientLogos = ${JSON.stringify(getAvailableLogos())};`;
      }
      return null;
    },
    configureServer(server) {
      const handleFileChange = (filePath) => {
        if (filePath.startsWith(clientsDir)) {
          const mod = server.moduleGraph.getModuleById(resolvedVirtualModuleId);
          if (mod) server.moduleGraph.invalidateModule(mod);
          server.ws.send({ type: 'full-reload' });
        }
      };
      server.watcher.on('add', handleFileChange);
      server.watcher.on('unlink', handleFileChange);
    },
  };
}

export default defineConfig({
  plugins: [react(), clientLogosManifestPlugin()],
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});


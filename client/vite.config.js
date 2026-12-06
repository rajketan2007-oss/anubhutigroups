import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function publicAssetManifestPlugin() {
  const virtualLogosId = 'virtual:client-logos';
  const resolvedLogosId = '\0' + virtualLogosId;
  const virtualManifestId = 'virtual:public-manifest';
  const resolvedManifestId = '\0' + virtualManifestId;

  const publicRoot = path.resolve(__dirname, 'public');
  const legacyClientsDir = path.join(publicRoot, 'assets', 'clients');
  const clientsDir = path.join(publicRoot, 'images', 'clients');
  const teamDir = path.join(publicRoot, 'images', 'team');
  const realtorDir = path.join(publicRoot, 'images', 'realtor');
  const interiorsCompletedDir = path.join(publicRoot, 'images', 'interiors', 'completed');
  const interiorsOngoingDir = path.join(publicRoot, 'images', 'interiors', 'ongoing');
  const constructionOngoingDir = path.join(publicRoot, 'images', 'construction', 'ongoing');
  const constructionCompletedDir = path.join(publicRoot, 'images', 'construction', 'completed');

  const scanImages = (dirPath, urlPrefix) => {
    try {
      if (!fs.existsSync(dirPath)) return [];
      return fs
        .readdirSync(dirPath)
        .filter((file) => /\.(png|jpe?g|webp|svg|avif)$/i.test(file))
        .sort()
        .map((file) => `${urlPrefix}/${file}`);
    } catch {
      return [];
    }
  };

  const getManifest = () => ({
    clientLogos: [
      ...scanImages(clientsDir, '/images/clients'),
      ...scanImages(legacyClientsDir, '/assets/clients'),
    ],
    teamPhotos: scanImages(teamDir, '/images/team'),
    realtorImages: scanImages(realtorDir, '/images/realtor'),
    interiorCompletedImages: scanImages(interiorsCompletedDir, '/images/interiors/completed'),
    interiorOngoingImages: scanImages(interiorsOngoingDir, '/images/interiors/ongoing'),
    constructionOngoingImages: scanImages(constructionOngoingDir, '/images/construction/ongoing'),
    constructionCompletedImages: scanImages(constructionCompletedDir, '/images/construction/completed'),
  });

  const watchedDirs = [
    legacyClientsDir,
    clientsDir,
    teamDir,
    realtorDir,
    interiorsCompletedDir,
    interiorsOngoingDir,
    constructionOngoingDir,
    constructionCompletedDir,
  ];

  return {
    name: 'public-asset-manifest',
    resolveId(id) {
      if (id === virtualLogosId) return resolvedLogosId;
      if (id === virtualManifestId) return resolvedManifestId;
      return null;
    },
    load(id) {
      if (id === resolvedLogosId) {
        const manifest = getManifest();
        return `export const availableClientLogos = ${JSON.stringify(manifest.clientLogos)};`;
      }
      if (id === resolvedManifestId) {
        return `export const publicManifest = ${JSON.stringify(getManifest())};`;
      }
      return null;
    },
    configureServer(server) {
      const handleFileChange = (filePath) => {
        if (watchedDirs.some((dir) => filePath.startsWith(dir))) {
          [resolvedLogosId, resolvedManifestId].forEach((id) => {
            const mod = server.moduleGraph.getModuleById(id);
            if (mod) server.moduleGraph.invalidateModule(mod);
          });
          server.ws.send({ type: 'full-reload' });
        }
      };
      server.watcher.on('add', handleFileChange);
      server.watcher.on('unlink', handleFileChange);
    },
  };
}

export default defineConfig({
  plugins: [react(), publicAssetManifestPlugin()],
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


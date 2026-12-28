import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readdirSync, existsSync } from 'node:fs';

const __dirname = dirname(fileURLToPath(import.meta.url));

function collectInputs() {
  const inputs = {
    main: resolve(__dirname, 'index.html'),
    projects: resolve(__dirname, 'projects/index.html'),
    experience: resolve(__dirname, 'experience/index.html'),
    writing: resolve(__dirname, 'writing/index.html'),
    contact: resolve(__dirname, 'contact/index.html'),
  };

  const writingDir = resolve(__dirname, 'writing');
  if (existsSync(writingDir)) {
    for (const entry of readdirSync(writingDir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        const htmlPath = resolve(writingDir, entry.name, 'index.html');
        if (existsSync(htmlPath)) {
          inputs[`writing-${entry.name}`] = htmlPath;
        }
      }
    }
  }

  return inputs;
}

export default defineConfig({
  plugins: [tailwindcss()],
  base: '/',
  build: {
    rollupOptions: {
      input: collectInputs(),
    },
  },
});

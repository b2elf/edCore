import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves the repo at /edCore/, so assets must load from that subpath.
export default defineConfig({ base: '/edCore/', plugins: [react()] });

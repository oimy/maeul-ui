import tailwindcss from '@tailwindcss/vite';
import basicSsl from '@vitejs/plugin-basic-ssl';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { defineConfig } from 'vite';
import svgr from 'vite-plugin-svgr';
import containerClasses from './scripts/container-classes.plugin.ts';
import searchPages from './scripts/search-pages.plugin.ts';
import slowVideo from './scripts/slow-video.plugin.ts';

export default defineConfig({
    plugins: [react(), svgr(), containerClasses(), tailwindcss(), basicSsl(), slowVideo(), searchPages()],
    server: {
        host: '0.0.0.0',
        port: 3422,
        allowedHosts: ['flower-local.soia.asia'],
        proxy: {},
    },
    resolve: {
        alias: {
            '@css': resolve(import.meta.dirname, 'src/css'),
            '@assets': resolve(import.meta.dirname, 'src/assets'),
            '@apis': resolve(import.meta.dirname, 'src/main/apis'),
            '@components': resolve(import.meta.dirname, 'src/main/components'),
            '@hooks': resolve(import.meta.dirname, 'src/main/hooks'),
            '@pages': resolve(import.meta.dirname, 'src/main/pages'),
            '@utils': resolve(import.meta.dirname, 'src/main/utils'),
        },
    },
    css: {
        modules: {
            localsConvention: 'camelCase',
        },
    },
});

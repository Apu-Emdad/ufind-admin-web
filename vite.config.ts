/* eslint-disable check-file/filename-naming-convention */
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    resolve: {
      alias: {
        src: '/src',
        styles: '/src/styles',
      },
    },
    server: {
      port: parseInt(env.PORT) || 5173,
    },
    preview: {
      port: parseInt(env.PORT) || 4173,
    },
    build: {
      cssCodeSplit: false, // Ensure all CSS is bundled into a single file
      rollupOptions: {
        output: {
          assetFileNames: (assetInfo) => {
            if (assetInfo.name?.endsWith('.css')) {
              return 'css/style.css'; // Place the CSS file in the `css` folder
            }
            return 'assets/[name].[hash].[ext]'; // Default for other assets
          },
        },
      },
    },
    define: {
      'process.env': env,
    },
  };
});

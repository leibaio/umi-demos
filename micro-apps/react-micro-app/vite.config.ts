// import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import qiankun from 'vite-plugin-qiankun';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // react(),
    qiankun('react-app', {
      // 子应用名字，与主应用注册的子应用名字保持一致
      useDevMode: true,
    }),
  ],
  server: {
    port: 8001, // 与主应用配置的端口一致
    cors: true,
    origin: 'http://localhost:8001',
  },
});

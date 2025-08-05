import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import qiankun from 'vite-plugin-qiankun';

export default defineConfig({
  plugins: [
    vue(),
    qiankun('vue-micro-app', {
      // 子应用名称，需要与主应用配置一致
      useDevMode: true,
    }),
  ],
  base: process.env.NODE_ENV === 'production' ? '/vue-app/' : '/',
  server: {
    port: 8002, // 与主应用配置的端口一致
    cors: true,
    origin: 'http://localhost:8002',
  },
});

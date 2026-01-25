import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
     plugins: [
      react(),
      // PWA 插件配置
      VitePWA({
        registerType: 'autoUpdate', // 自动更新 Service Worker
        injectRegister: 'auto',
        // 包含 public 目录下的静态资源
        includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg'],
        manifest: {
          name: 'CALCULATOR',
          short_name: 'VOLUME_CALCULATOR',
          description: '体积计算器',
          theme_color: '#0e77ff',
          background_color: '#fdfdfd',
          display: 'standalone',
          start_url: '/',
          icons: [
            {
              src: 'image.png', // 对应 public/pwa-192x192.png
              sizes: '192x192',
              type: 'image/png'
            },
            {
              src: 'image.png', // 对应 public/pwa-512x512.png
              sizes: '512x512',
              type: 'image/png'
            },
            {
              src: 'image.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any maskable' // 适配安卓自适应图标
            }
          ]
        },
        workbox: {
          // 定义哪些文件需要被缓存以实现离线访问
          globPatterns: ['**/*.{js,css,html,ico,png,svg,json}']
        },
        devOptions: {
          enabled: true // 开启开发模式下的 PWA 模拟，方便调试
        }
      })
    ],

      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});

import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // 本地开发默认 localhost:3000；docker compose 注入 API_PROXY_TARGET=http://myserver:3000
  const proxyTarget = env.API_PROXY_TARGET || 'http://localhost:3000'

  return {
    plugins: [vue()],
    server: {
      host: true, // 监听 0.0.0.0：docker 端口映射后宿主机才能访问容器内 dev server
      port: 5173,
      watch: {
        // Windows + Docker Desktop 的 bind mount 文件事件不可靠，容器内需轮询触发 HMR
        usePolling: process.env.CHOKIDAR_USEPOLLING === 'true',
      },
      proxy: {
        // 不 rewrite：后端已设全局前缀 /api，原样转发
        '/api': { target: proxyTarget, changeOrigin: true },
      },
    },
  }
})

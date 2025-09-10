import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import { defineConfig } from 'vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '#': resolve(__dirname, 'src'),
    },
  },
  server: {
    host: '0.0.0.0', // 외부 접근 허용
    port: Number(process.env.APP_PORT),
    open: true,
    allowedHosts: true,
  },
  build: {
    target: 'es2015',
    outDir: 'dist',
    assetsDir: 'assets',
    /**
     * 소스맵 생성 설정
     * true: 개발 및 프로덕션에서 소스맵 생성 (.js.map 파일)
     * false: 소스맵 생성하지 않음 (번들 크기 최소화)
     * 'inline': 인라인 소스맵 (번들 파일에 포함, 크기 증가)
     * 'hidden': 소스맵 생성하지만 참조 주석 제거 (보안)
     * 환경별 최적화: 개발-true, 프로덕션-hidden
     */
    sourcemap: process.env.NODE_ENV === 'development' ? true : 'hidden',
    rollupOptions: {
      output: {
        chunkFileNames: 'js/[name]-[hash].js',
        entryFileNames: 'js/[name]-[hash].js',
        assetFileNames: '[ext]/[name]-[hash].[ext]',
        manualChunks: {
          /* 벤더 청크 - Vue 생태계 */
          vendor: ['vue', 'vue-router', 'pinia'],
          /* UI 청크 - Element Plus */
          ui: ['element-plus', '@element-plus/icons-vue'],
        },
      },
    },
    /* 청크 크기 경고 임계값 조정 */
    chunkSizeWarningLimit: 600,
  },
})

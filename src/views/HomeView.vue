<script setup lang="ts">
import { useCounterStore } from '#/stores/counter'
import { ElButton, ElIcon, ElMessage } from 'element-plus'
import { Plus, Minus, Refresh, Document } from '@element-plus/icons-vue'
import ThemeCustomizer from '#/components/ThemeCustomizer.vue'

/* Element Plus 스타일 - 사용하는 컴포넌트만 */
import 'element-plus/es/components/button/style/css'
import 'element-plus/es/components/icon/style/css'
import 'element-plus/es/components/message/style/css'

// Pinia 스토어 사용
const counter = useCounterStore()

// 카운터 데모 함수
const handleCounterDemo = () => {
  ElMessage({
    message: `현재 카운터 값: ${counter.count}, 더블 값: ${counter.doubleCount}`,
    type: 'info',
  })
}
</script>

<template>
  <div class="home">
    <h1>Vue 3 + TypeScript + Pinia + Element Plus</h1>
    <p class="description">
      현대적인 Vue 3 보일러플레이트에 오신 것을 환영합니다!
    </p>
    
    <div class="features">
      <div class="feature-card">
        <h3>⚡ Vite</h3>
        <p>빠른 개발 서버와 번들링</p>
      </div>
      <div class="feature-card">
        <h3>🎯 TypeScript</h3>
        <p>타입 안전성과 개발자 경험 향상</p>
      </div>
      <div class="feature-card">
        <h3>🍍 Pinia</h3>
        <p>직관적인 상태 관리</p>
      </div>
      <div class="feature-card">
        <h3>🎨 Element Plus</h3>
        <p>풍부한 UI 컴포넌트</p>
      </div>
    </div>

    <div class="actions">
      <ElButton type="primary" @click="handleCounterDemo">
        카운터 데모: {{ counter.count }}
      </ElButton>
      <ElButton type="success" @click="counter.increment">
        <ElIcon><Plus /></ElIcon>
        증가
      </ElButton>
      <ElButton type="warning" @click="counter.decrement">
        <ElIcon><Minus /></ElIcon>
        감소
      </ElButton>
      <ElButton type="info" @click="counter.reset">
        <ElIcon><Refresh /></ElIcon>
        리셋
      </ElButton>
    </div>
    
    <div class="navigation">
      <ElButton type="primary" plain @click="$router.push('/about')">
        <ElIcon><Document /></ElIcon>
        About 페이지로 이동
      </ElButton>
    </div>
  </div>

  <!-- 테마 커스터마이저 -->
  <ThemeCustomizer />
</template>

<style scoped>
.home {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  text-align: center;
}

.description {
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 3rem;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.feature-card {
  padding: 1.5rem;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.feature-card h3 {
  margin: 0 0 0.5rem 0;
  color: #333;
}

.feature-card p {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

.actions {
  margin: 2rem 0;
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.navigation {
  margin-top: 1rem;
}
</style>
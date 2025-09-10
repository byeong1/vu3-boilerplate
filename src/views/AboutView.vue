<script setup lang="ts">
import { 
  ElButton, 
  ElIcon, 
  ElRow, 
  ElCol, 
  ElCard, 
  ElMessage, 
  ElNotification 
} from 'element-plus'
import { Bell, ChatDotRound, ArrowLeft } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'

/* Element Plus 스타일 - 사용하는 컴포넌트만 */
import 'element-plus/es/components/button/style/css'
import 'element-plus/es/components/icon/style/css'
import 'element-plus/es/components/row/style/css'
import 'element-plus/es/components/col/style/css'
import 'element-plus/es/components/card/style/css'
import 'element-plus/es/components/message/style/css'
import 'element-plus/es/components/notification/style/css'

// 라우터 사용
const router = useRouter()

// 알림 데모 함수
const showNotification = () => {
  ElNotification({
    title: 'Element Plus 알림',
    message: '이것은 Element Plus 알림 컴포넌트입니다.',
    type: 'success',
    duration: 3000,
  })
}

// 메시지 데모 함수
const showMessage = () => {
  ElMessage({
    message: 'Element Plus가 성공적으로 설정되었습니다!',
    type: 'success',
    showClose: true,
  })
}
</script>

<template>
  <div class="about">
    <h1>About</h1>
    <p>이 프로젝트는 Vue 3 기반의 현대적인 프론트엔드 보일러플레이트입니다.</p>
    
    <div class="tech-stack">
      <h2>기술 스택</h2>
      <ul>
        <li><strong>Vue 3</strong> - Composition API와 script setup 문법 사용</li>
        <li><strong>TypeScript</strong> - 타입 안전성 보장</li>
        <li><strong>Vite</strong> - 빠른 개발 서버와 번들링</li>
        <li><strong>Vue Router 4</strong> - SPA 라우팅</li>
        <li><strong>Pinia</strong> - 상태 관리</li>
        <li><strong>Element Plus</strong> - UI 컴포넌트 라이브러리</li>
        <li><strong>Prettier</strong> - 코드 포맷팅</li>
      </ul>
    </div>

    <div class="features-demo">
      <h2>Element Plus 컴포넌트 데모</h2>
      <ElRow :gutter="20">
        <ElCol :span="12">
          <ElCard shadow="hover">
            <template #header>
              <div class="card-header">
                <span>알림 데모</span>
              </div>
            </template>
            <ElButton @click="showNotification" type="primary">
              <ElIcon><Bell /></ElIcon>
              알림 보기
            </ElButton>
          </ElCard>
        </ElCol>
        <ElCol :span="12">
          <ElCard shadow="hover">
            <template #header>
              <div class="card-header">
                <span>메시지 데모</span>
              </div>
            </template>
            <ElButton @click="showMessage" type="success">
              <ElIcon><ChatDotRound /></ElIcon>
              메시지 보기
            </ElButton>
          </ElCard>
        </ElCol>
      </ElRow>
    </div>

    <div class="actions">
      <ElButton type="primary" plain @click="router.push('/')">
        <ElIcon><ArrowLeft /></ElIcon>
        홈으로 돌아가기
      </ElButton>
    </div>
  </div>
</template>

<style scoped>
.about {
  /* 모바일 레이아웃에 맞춰 전체 너비 사용 */
  width: 100%;
  padding: 16px;
}

.tech-stack {
  margin: 2rem 0;
}

.tech-stack ul {
  text-align: left;
  margin: 1rem 0;
}

.tech-stack li {
  margin: 0.5rem 0;
  line-height: 1.6;
}

.features-demo {
  margin: 2rem 0;
}

.card-header {
  font-weight: 600;
}

.actions {
  margin-top: 2rem;
  text-align: center;
}
</style>
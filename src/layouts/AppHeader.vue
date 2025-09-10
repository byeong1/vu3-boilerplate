<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useThemeStore } from '#/stores/theme'
import { ElButton, ElIcon, ElDropdown, ElDropdownMenu, ElDropdownItem } from 'element-plus'
import { 
  ArrowLeft, 
  Setting, 
  Moon, 
  Sunny, 
  Menu,
  More
} from '@element-plus/icons-vue'

/* Element Plus 스타일 - 사용하는 컴포넌트만 */
import 'element-plus/es/components/button/style/css'
import 'element-plus/es/components/icon/style/css'
import 'element-plus/es/components/dropdown/style/css'

const router = useRouter()
const route = useRoute()
const themeStore = useThemeStore()

/* 상태 */
const showBackButton = ref(true) // 라우트에 따라 동적으로 설정 가능

/* 메서드 */
const goBack = () => {
  if (window.history.length > 1) {
    router.go(-1)
  } else {
    router.push('/')
  }
}

const toggleTheme = () => {
  themeStore.toggleMode()
}

const goToSettings = () => {
  router.push('/settings')
}
</script>

<template>
  <header class="app-header">
    <div class="header-content">
      <!-- 왼쪽 영역 -->
      <div class="header-left">
        <ElButton
          v-if="showBackButton && route.path !== '/'"
          type="text"
          class="back-button"
          @click="goBack"
        >
          <ElIcon><ArrowLeft /></ElIcon>
        </ElButton>
        <h1 class="app-title">{{ route.meta.title || 'Vue3 앱' }}</h1>
      </div>
      
      <!-- 오른쪽 영역 -->
      <div class="header-right">
        <!-- 테마 토글 버튼 -->
        <ElButton
          type="text"
          class="header-action-button"
          @click="toggleTheme"
        >
          <ElIcon>
            <Sunny v-if="themeStore.currentTheme.mode === 'dark'" />
            <Moon v-else />
          </ElIcon>
        </ElButton>
        
        <!-- 더보기 메뉴 -->
        <ElDropdown trigger="click">
          <ElButton type="text" class="header-action-button">
            <ElIcon><More /></ElIcon>
          </ElButton>
          <template #dropdown>
            <ElDropdownMenu>
              <ElDropdownItem @click="goToSettings">
                <ElIcon><Setting /></ElIcon>
                설정
              </ElDropdownItem>
              <ElDropdownItem divided @click="router.push('/about')">
                <ElIcon><Menu /></ElIcon>
                정보
              </ElDropdownItem>
            </ElDropdownMenu>
          </template>
        </ElDropdown>
      </div>
    </div>
  </header>
</template>

<style scoped>
/* 앱 헤더 */
.app-header {
  grid-area: header;
  width: 100%;
  height: var(--app-header-height);
  background: var(--app-surface-color);
  border-bottom: 1px solid var(--app-border-color);
  z-index: 100;
  
  /* 그라데이션 효과 */
  background: linear-gradient(
    to bottom,
    var(--app-surface-color) 0%,
    rgba(var(--app-surface-color-rgb, 245, 247, 250), 0.95) 100%
  );
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

/* 모바일 디바이스에서 헤더 최적화 */
@media (max-width: 767px) {
  .app-header {
    left: 0;
    transform: none;
    max-width: 100%;
  }
}

/* 소형 스마트폰 헤더 최적화 */
@media (max-width: 374px) {
  .header-content {
    padding: 0 var(--app-spacing-sm);
  }
  
  .app-title {
    font-size: 1rem;
  }
}

/* 헤더 컨텐츠 */
.header-content {
  height: 100%;
  padding: 0 var(--app-spacing-md);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* 왼쪽 영역 */
.header-left {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0; /* 텍스트 오버플로우를 위해 필요 */
}

.back-button {
  margin-right: var(--app-spacing-sm);
  padding: var(--app-spacing-sm);
  min-width: var(--app-touch-target-min);
  height: var(--app-touch-target-min);
  border-radius: var(--app-spacing-sm);
}

.app-title {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--app-text-color);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 오른쪽 영역 */
.header-right {
  display: flex;
  align-items: center;
  gap: var(--app-spacing-xs);
}

.header-action-button {
  width: var(--app-touch-target-min);
  height: var(--app-touch-target-min);
  border-radius: var(--app-spacing-sm);
  padding: var(--app-spacing-sm);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 터치 친화적 스타일 */
.header-action-button:hover,
.back-button:hover {
  background-color: var(--app-hover-color, rgba(0, 0, 0, 0.05));
}

.header-action-button:active,
.back-button:active {
  background-color: var(--app-active-color, rgba(0, 0, 0, 0.1));
  transform: scale(0.95);
  transition: transform 0.1s ease;
}

/* 다크모드에서 호버 색상 */
.dark-mode .header-action-button:hover,
.dark-mode .back-button:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.dark-mode .header-action-button:active,
.dark-mode .back-button:active {
  background-color: rgba(255, 255, 255, 0.15);
}

/* iOS Safe Area 지원 */
@supports (padding: max(0px)) {
  .app-header {
    padding-top: var(--app-safe-area-top);
    height: var(--app-header-total-height);
  }
  
  .header-content {
    height: var(--app-header-height);
  }
}

/* 고해상도 디스플레이 최적화 */
@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
  .app-header {
    border-bottom-width: 0.5px;
  }
}

/* 터치 타겟 최적화 */
@media (pointer: coarse) {
  .header-action-button,
  .back-button {
    min-width: var(--app-touch-target-min);
    min-height: var(--app-touch-target-min);
  }
}
</style>
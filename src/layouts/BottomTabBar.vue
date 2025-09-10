<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElButton, ElIcon, ElBadge } from 'element-plus'
import { 
  House, 
  User, 
  Setting, 
  InfoFilled,
  Message
} from '@element-plus/icons-vue'

/* Element Plus 스타일 - 사용하는 컴포넌트만 */
import 'element-plus/es/components/button/style/css'
import 'element-plus/es/components/icon/style/css'
import 'element-plus/es/components/badge/style/css'

const route = useRoute()
const router = useRouter()

/* 탭 메뉴 구성 */
const tabs = [
  {
    name: 'home',
    path: '/',
    icon: House,
    label: '홈',
    badge: 0
  },
  {
    name: 'profile',
    path: '/profile',
    icon: User,
    label: '프로필',
    badge: 0
  },
  {
    name: 'messages',
    path: '/messages',
    icon: Message,
    label: '메시지',
    badge: 3 // 예시 뱃지
  },
  {
    name: 'about',
    path: '/about',
    icon: InfoFilled,
    label: '정보',
    badge: 0
  },
  {
    name: 'settings',
    path: '/settings',
    icon: Setting,
    label: '설정',
    badge: 0
  }
]

/* 현재 활성 탭 확인 */
const activeTab = computed(() => {
  const currentPath = route.path
  const activeItem = tabs.find(tab => tab.path === currentPath)
  return activeItem?.name || 'home'
})

/* 탭 클릭 핸들러 */
const navigateToTab = (path: string) => {
  if (route.path !== path) {
    router.push(path)
  }
}
</script>

<template>
  <nav class="bottom-tab-bar">
    <div class="tab-container">
      <div
        v-for="tab in tabs"
        :key="tab.name"
        class="tab-item"
        :class="{ active: activeTab === tab.name }"
        @click="navigateToTab(tab.path)"
      >
        <ElButton
          type="text"
          class="tab-button"
          :class="{ active: activeTab === tab.name }"
        >
          <div class="tab-content">
            <div class="tab-icon-wrapper">
              <ElBadge
                v-if="tab.badge > 0"
                :value="tab.badge"
                :max="99"
                class="tab-badge"
              >
                <ElIcon class="tab-icon">
                  <component :is="tab.icon" />
                </ElIcon>
              </ElBadge>
              <ElIcon v-else class="tab-icon">
                <component :is="tab.icon" />
              </ElIcon>
            </div>
            <span class="tab-label">{{ tab.label }}</span>
          </div>
        </ElButton>
      </div>
    </div>
  </nav>
</template>

<style scoped>
/* 하단 탭바 */
.bottom-tab-bar {
  grid-area: footer;
  width: 100%;
  max-width: var(--app-mobile-max-width);
  height: var(--app-footer-height);
  background: var(--app-surface-color);
  border-top: 1px solid var(--app-border-color);
  z-index: 100;
  
  /* 기본적으로 중앙 정렬 */
  position: relative;
  left: 50%;
  transform: translateX(-50%);
  
  /* 그라데이션 효과 */
  background: linear-gradient(
    to top,
    var(--app-surface-color) 0%,
    rgba(var(--app-surface-color-rgb, 245, 247, 250), 0.95) 100%
  );
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

/* 모바일 디바이스에서 탭바 최적화 - 세로모드에서만 적용 */
@media (max-width: 767px) and (orientation: portrait) {
  .bottom-tab-bar {
    left: 0;
    transform: none;
    max-width: 100vw;
  }
}

/* 탭 컨테이너 */
.tab-container {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 0 var(--app-spacing-sm);
}

/* 탭 아이템 */
.tab-item {
  flex: 1;
  display: flex;
  justify-content: center;
  cursor: pointer;
  /* 즉시 반응을 위해 transition 제거 */
}

.tab-button {
  width: 100%;
  height: 100%;
  border-radius: calc(var(--app-spacing-md) + var(--app-spacing-xs));
  padding: var(--app-spacing-xs) var(--app-spacing-xs);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: var(--app-touch-target-comfortable);
  
  /* 기본 상태 */
  color: var(--app-text-secondary, #909399);
  background-color: transparent;
  border: none;
  
  /* Element Plus 기본 transition 완전 제거 */
  transition: none !important;
  
  /* 모바일 하드웨어 가속 최적화 */
  will-change: color, background-color;
  transform: translate3d(0, 0, 0);
}

/* 활성 탭 스타일 */
.tab-button.active {
  color: var(--el-color-primary);
  background-color: var(--app-primary-bg, rgba(64, 158, 255, 0.1));
}

/* 탭 컨텐츠 */
.tab-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: calc(var(--app-spacing-xs) / 2);
  width: 100%;
}

/* 탭 아이콘 래퍼 */
.tab-icon-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 탭 아이콘 */
.tab-icon {
  font-size: 1.25rem;
  /* 모바일에서는 모든 transition 제거, 데스크탑에서만 크기 애니메이션 */
  transition: none;
  will-change: transform;
  transform: translate3d(0, 0, 0);
}

/* Element Plus ElIcon 내부 transition 완전 제거 */
.tab-icon :deep(.el-icon) {
  transition: none !important;
  -webkit-transition: none !important;
  will-change: color;
  transform: translate3d(0, 0, 0);
}

.tab-button.active .tab-icon {
  font-size: 1.375rem;
  transform: translate3d(0, 0, 0) scale(1.1);
}

/* 탭 라벨 */
.tab-label {
  font-size: 0.625rem;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  /* 즉시 색상 변경을 위해 transition 제거 */
  transition: none !important;
  will-change: color;
  transform: translate3d(0, 0, 0);
}

.tab-button.active .tab-label {
  font-weight: 600;
}

/* 뱃지 스타일 */
.tab-badge :deep(.el-badge__content) {
  font-size: 10px;
  padding: 0 4px;
  min-width: 16px;
  height: 16px;
  line-height: 16px;
}

/* 터치 상호작용 효과 */
.tab-item:active .tab-button {
  transform: scale(0.95);
  background-color: var(--app-active-color, rgba(0, 0, 0, 0.05));
  transition: transform 0.1s ease, background-color 0.1s ease;
}

.tab-item:active .tab-button.active {
  background-color: var(--app-primary-active, rgba(64, 158, 255, 0.15));
}

/* 다크모드 활성화 */
.dark-mode .tab-item:active .tab-button {
  background-color: rgba(255, 255, 255, 0.1);
}

.dark-mode .tab-item:active .tab-button.active {
  background-color: rgba(64, 158, 255, 0.2);
}

/* 호버 효과 (데스크탑) */
@media (hover: hover) {
  .tab-item:hover .tab-button {
    background-color: var(--app-hover-color, rgba(0, 0, 0, 0.03));
  }
  
  .tab-item:hover .tab-button.active {
    background-color: var(--app-primary-hover, rgba(64, 158, 255, 0.12));
  }
  
  .dark-mode .tab-item:hover .tab-button {
    background-color: rgba(255, 255, 255, 0.05);
  }
  
  .dark-mode .tab-item:hover .tab-button.active {
    background-color: rgba(64, 158, 255, 0.15);
  }
}

/* 모바일 Safe Area 지원 (iOS, Android, 태블릿 등) - PWA 모드가 아닐 때만 */
@supports (padding: max(0px)) {
  @media not all and (display-mode: standalone) {
    .bottom-tab-bar {
      padding-bottom: env(safe-area-inset-bottom, 0px);
      height: calc(var(--app-footer-height) + env(safe-area-inset-bottom, 0px));
    }
    
    .tab-container {
      height: var(--app-footer-height);
    }
  }
}

/* PWA Standalone 모드에서는 최소한의 패딩 유지 */
@media all and (display-mode: standalone) {
  .bottom-tab-bar {
    padding-bottom: max(env(safe-area-inset-bottom, 0px), 5px);
    height: calc(var(--app-footer-height) + max(env(safe-area-inset-bottom, 0px), 5px));
  }
  
  .tab-container {
    height: var(--app-footer-height);
  }
}

/* 고해상도 디스플레이 최적화 */
@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
  .bottom-tab-bar {
    border-top-width: 0.5px;
  }
}

/* 소형 스마트폰에서 라벨 숨김 및 아이콘 크기 조정 */
@media (max-width: 374px) {
  .tab-label {
    display: none;
  }
  
  .tab-icon {
    font-size: 1.375rem;
  }
  
  .tab-button.active .tab-icon {
    font-size: 1.5rem;
  }
  
  .tab-container {
    padding: 0 var(--app-spacing-xs);
  }
}

/* 초소형 스마트폰 최적화 */
@media (max-width: 320px) {
  .tab-button {
    border-radius: var(--app-spacing-sm);
  }
}

/* 터치 타겟 최적화 */
@media (pointer: coarse) {
  .tab-button {
    min-height: var(--app-touch-target-min);
    min-width: var(--app-touch-target-min);
  }
}

/* 진동 효과 (웹 표준) */
@media (hover: none) and (pointer: coarse) {
  .tab-item:active {
    /* 모바일에서 진동 피드백은 JavaScript로 구현 */
    animation: tap-feedback 0.1s ease;
  }
}

@keyframes tap-feedback {
  0% { transform: scale(1); }
  50% { transform: scale(0.95); }
  100% { transform: scale(1); }
}

/* 모바일 전용 즉시 반응 최적화 */
@media (hover: none) and (pointer: coarse) {
  .tab-button {
    /* 모바일에서 완전한 즉시 반응 */
    transition: none !important;
    -webkit-transition: none !important;
    -webkit-tap-highlight-color: transparent;
  }
  
  .tab-icon {
    /* 모바일에서 아이콘 애니메이션 완전 제거 */
    transition: none !important;
    -webkit-transition: none !important;
  }
  
  .tab-label {
    /* 모바일에서 라벨 애니메이션 완전 제거 */
    transition: none !important;
    -webkit-transition: none !important;
  }
  
  /* 모바일에서 모든 하위 요소 transition 완전 차단 */
  .tab-button * {
    transition: none !important;
    -webkit-transition: none !important;
    animation: none !important;
    -webkit-animation: none !important;
  }
  
  /* Element Plus 컴포넌트 내부 요소들까지 완전 차단 */
  .tab-button :deep(*) {
    transition: none !important;
    -webkit-transition: none !important;
    animation: none !important;
    -webkit-animation: none !important;
  }
  
  /* 모바일에서 즉시 색상 변경을 위한 강제 렌더링 */
  .tab-button.active {
    color: #409eff !important; /* CSS 변수 대신 고정값 사용 */
    background-color: rgba(64, 158, 255, 0.1) !important;
    /* 브라우저 렌더링 강제 최적화 */
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
  }
  
  /* 모바일에서 활성 아이콘과 텍스트 색상 즉시 적용 */
  .tab-button.active .tab-icon,
  .tab-button.active .tab-label {
    color: #409eff !important; /* CSS 변수 대신 고정값 사용 */
  }
}

/* 가로모드에서 하단바 최적화 */
@media (orientation: landscape) {
  .bottom-tab-bar {
    /* 가로모드에서 최대 너비 조정 */
    max-width: var(--app-mobile-max-width-landscape);
    
    /* 가로모드에서 Safe Area 대응 */
    padding-left: env(safe-area-inset-left, 0px);
    padding-right: env(safe-area-inset-right, 0px);
  }
  
  .tab-container {
    /* 가로모드에서 좌우 여백 조정 */
    padding: 0 max(var(--app-spacing-sm), env(safe-area-inset-left, 0px));
  }
}

/* 태블릿 가로모드에서 하단바 최적화 */
@media (orientation: landscape) and (min-width: 768px) {
  .bottom-tab-bar {
    max-width: min(100vw, 1200px);
    /* 태블릿에서는 그림자 효과 추가 */
    box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1);
  }
}

/* 소형 기기 가로모드 최적화 */
@media (orientation: landscape) and (max-height: 500px) {
  .bottom-tab-bar {
    /* 작은 가로 화면에서 높이 조정 */
    height: var(--app-footer-height-landscape-small);
  }
  
  .tab-container {
    height: var(--app-footer-height-landscape-small);
    /* 더 작은 패딩 적용 */
    padding: 0 var(--app-spacing-xs);
  }
  
  .tab-label {
    /* 작은 가로 화면에서 폰트 크기 줄이기 */
    font-size: 0.5rem;
  }
}
</style>
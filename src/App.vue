<script setup lang="ts">
import AppHeader from '#/layouts/AppHeader.vue';
import BottomTabBar from '#/layouts/BottomTabBar.vue';
import { onMounted, onUnmounted } from 'vue';

// 스크롤 이벤트 위임을 위한 변수
let mainContentElement: HTMLElement | null = null

// 스크롤 이벤트 핸들러
const handleWheel = (event: WheelEvent) => {
  // 이벤트 타겟이 메인 컨텐츠 영역이 아닌 경우에만 위임
  const target = event.target as Element | null
  if (mainContentElement && target && !target.closest('.main-content')) {
    // 스크롤을 메인 컨텐츠로 위임
    mainContentElement.scrollTop += event.deltaY
    event.preventDefault()
  }
}

// 터치 스크롤 지원을 위한 변수
let touchStartY = 0
let touchMoveY = 0

const handleTouchStart = (event: TouchEvent) => {
  touchStartY = event.touches[0].clientY
}

const handleTouchMove = (event: TouchEvent) => {
  const target = event.target as Element | null
  if (mainContentElement && target && !target.closest('.main-content')) {
    touchMoveY = event.touches[0].clientY
    const deltaY = touchStartY - touchMoveY

    if (Math.abs(deltaY) > 5) { // 최소 이동 거리
      mainContentElement.scrollTop += deltaY * 2 // 터치 감도 조정
      touchStartY = touchMoveY
      event.preventDefault()
    }
  }
}

onMounted(() => {
  mainContentElement = document.querySelector('.main-content')

  // 데스크톱 마우스 휠 이벤트
  document.addEventListener('wheel', handleWheel, { passive: false })

  // 모바일 터치 이벤트
  document.addEventListener('touchstart', handleTouchStart, { passive: true })
  document.addEventListener('touchmove', handleTouchMove, { passive: false })
})

onUnmounted(() => {
  document.removeEventListener('wheel', handleWheel)
  document.removeEventListener('touchstart', handleTouchStart)
  document.removeEventListener('touchmove', handleTouchMove)
})
</script>

<template>
  <div id="app">
    <!-- 상단 헤더 -->
    <AppHeader />

    <!-- 메인 컨텐츠 영역 -->
    <main class="main-content">
      <router-view />
    </main>

    <!-- 하단 탭바 -->
    <BottomTabBar />
  </div>
</template>

<style scoped>
/* 모바일 앱 컨테이너 */
#app {
  width: 100%;
  /* 동적 뷰포트 높이 사용 */
  height: 100dvh;
  max-width: var(--app-mobile-max-width);
  min-width: var(--app-mobile-min-width);
  margin: 0 auto;
  background: var(--app-bg-color);
  display: grid;
  grid-template-rows: var(--app-header-height) 1fr var(--app-footer-height);
  grid-template-areas:
    "header"
    "main"
    "footer";
  position: relative;
  overflow: hidden;

  /* 모바일 Safe Area 지원 (iOS, Android, 태블릿 등) */
  padding-top: env(safe-area-inset-top, 0px);
  padding-bottom: env(safe-area-inset-bottom, 0px);
  padding-left: env(safe-area-inset-left, 0px);
  padding-right: env(safe-area-inset-right, 0px);

  /* 데스크탑에서 모바일 디바이스 느낌 */
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.15);
  border-radius: 0;
}

/* 모바일 디바이스 대응 */
@media (max-width: 767px) {
  #app {
    max-width: 100vw;
    box-shadow: none;
    border-radius: 0;
  }
}

/* 가로모드 전용 스타일 */
@media (orientation: landscape) {
  #app {
    /* 가로모드에서 전체 화면 활용 */
    max-width: var(--app-mobile-max-width-landscape);
    width: 100vw;

    /* 가로모드 Safe Area 대응 - 모든 모바일 기기 (iOS, Android, 태블릿) */
    padding-top: env(safe-area-inset-top, 0px);
    padding-bottom: env(safe-area-inset-bottom, 0px);
    padding-left: env(safe-area-inset-left, 0px);
    padding-right: env(safe-area-inset-right, 0px);

    /* Grid 높이 조정 - CSS 변수 사용 */
    grid-template-rows:
      var(--app-header-height-landscape)
      1fr
      var(--app-footer-height-landscape);

    /* 회전 애니메이션 최적화 */
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    contain: layout style paint;
    will-change: transform;
  }

  .main-content {
    /* 가로모드에서 좌우 여백 최소화 */
    padding-left: 0;
    padding-right: 0;

    /* 성능 최적화 */
    contain: layout style;
  }
}

/* 큰 화면 태블릿 가로모드 */
@media (orientation: landscape) and (min-width: 768px) {
  #app {
    /* 태블릿에서는 중앙 정렬 유지하되 최대 너비 확장 */
    max-width: min(100vw, 1200px);
    margin: 0 auto;
    box-shadow: 0 0 30px rgba(0, 0, 0, 0.15);
    border-radius: 0;
  }
}

/* 작은 화면 가로모드 (폰 회전) */
@media (orientation: landscape) and (max-height: 500px) {
  #app {
    /* 작은 가로 화면에서 헤더/푸터 더욱 축소 */
    grid-template-rows:
      var(--app-header-height-landscape-small)
      1fr
      var(--app-footer-height-landscape-small);
  }
}

/* 소형 스마트폰 최적화 */
@media (max-width: 374px) {
  #app {
    min-width: 100vw;
  }
}

/* 메인 컨텐츠 영역 */
.main-content {
  grid-area: main;
  overflow-y: auto;
  padding: 0;
  background: var(--app-bg-color);

  /* 스크롤 최적화 */
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;

  /* 성능 최적화 */
  contain: layout style;
  transform: translateZ(0); /* 하드웨어 가속 활성화 */
}

/* 스크롤바 스타일링 (모바일에서는 숨김) */
.main-content::-webkit-scrollbar {
  width: 0;
  background: transparent;
}

/* 고해상도 디스플레이 최적화 */
@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
  #app {
    box-shadow: 0 0 30px rgba(0, 0, 0, 0.12);
  }
}
</style>

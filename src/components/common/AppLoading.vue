<script setup lang="ts">
import { computed } from 'vue'

/* Props 정의 */
interface Props {
  /** 로딩 타입 */
  type?: 'spinner' | 'dots' | 'bars' | 'pulse' | 'skeleton'
  /** 크기 */
  size?: 'small' | 'medium' | 'large' | 'extra-large'
  /** 색상 */
  color?: 'primary' | 'secondary' | 'white' | 'dark' | 'custom'
  /** 커스텀 색상 (color가 'custom'일 때) */
  customColor?: string
  /** 로딩 텍스트 */
  text?: string
  /** 텍스트 위치 */
  textPosition?: 'bottom' | 'right' | 'top' | 'left'
  /** 오버레이 모드 */
  overlay?: boolean
  /** 오버레이 배경 색상 */
  overlayColor?: string
  /** 전체 화면 모드 */
  fullscreen?: boolean
  /** 투명도 */
  opacity?: number
  /** 애니메이션 속도 */
  speed?: 'slow' | 'normal' | 'fast'
  /** 인라인 모드 (부모 요소에 맞춤) */
  inline?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'spinner',
  size: 'medium',
  color: 'primary',
  textPosition: 'bottom',
  overlay: false,
  fullscreen: false,
  opacity: 0.8,
  speed: 'normal',
  inline: false
})

/* 계산된 속성 */
const loadingClass = computed(() => {
  const classes = ['app-loading']
  
  // 타입 클래스
  classes.push(`app-loading--${props.type}`)
  
  // 크기 클래스
  classes.push(`app-loading--${props.size}`)
  
  // 색상 클래스
  classes.push(`app-loading--${props.color}`)
  
  // 속도 클래스
  classes.push(`app-loading--${props.speed}`)
  
  // 상태 클래스
  if (props.overlay) classes.push('app-loading--overlay')
  if (props.fullscreen) classes.push('app-loading--fullscreen')
  if (props.inline) classes.push('app-loading--inline')
  if (props.text) classes.push('app-loading--with-text')
  
  // 텍스트 위치 클래스
  if (props.text) classes.push(`app-loading--text-${props.textPosition}`)
  
  return classes
})

const loadingStyle = computed(() => {
  const styles: Record<string, string> = {}
  
  if (props.color === 'custom' && props.customColor) {
    styles['--loading-color'] = props.customColor
  }
  
  if (props.overlay && props.overlayColor) {
    styles['--overlay-bg'] = props.overlayColor
  }
  
  if (props.opacity !== 0.8) {
    styles['--overlay-opacity'] = props.opacity.toString()
  }
  
  return styles
})

const skeletonLines = computed(() => {
  // 스켈레톤 모드일 때 표시할 라인 수
  const lineCount = {
    small: 2,
    medium: 3,
    large: 4,
    'extra-large': 5
  }
  return Array(lineCount[props.size]).fill(0)
})
</script>

<template>
  <div 
    :class="loadingClass" 
    :style="loadingStyle"
    role="status" 
    :aria-label="text || '로딩 중'"
  >
    <!-- 오버레이 배경 -->
    <div v-if="overlay || fullscreen" class="app-loading__overlay"></div>
    
    <!-- 로딩 컨테이너 -->
    <div class="app-loading__container">
      <!-- 스피너 타입 -->
      <div v-if="type === 'spinner'" class="app-loading__spinner">
        <svg class="app-loading__spinner-circle" viewBox="0 0 50 50">
          <circle
            cx="25"
            cy="25"
            r="20"
            fill="none"
            stroke="currentColor"
            stroke-width="3"
            stroke-linecap="round"
            stroke-dasharray="31.416"
            stroke-dashoffset="31.416"
          />
        </svg>
      </div>

      <!-- 점 타입 -->
      <div v-else-if="type === 'dots'" class="app-loading__dots">
        <div class="app-loading__dot"></div>
        <div class="app-loading__dot"></div>
        <div class="app-loading__dot"></div>
      </div>

      <!-- 바 타입 -->
      <div v-else-if="type === 'bars'" class="app-loading__bars">
        <div class="app-loading__bar"></div>
        <div class="app-loading__bar"></div>
        <div class="app-loading__bar"></div>
        <div class="app-loading__bar"></div>
        <div class="app-loading__bar"></div>
      </div>

      <!-- 펄스 타입 -->
      <div v-else-if="type === 'pulse'" class="app-loading__pulse">
        <div class="app-loading__pulse-circle"></div>
        <div class="app-loading__pulse-circle"></div>
        <div class="app-loading__pulse-circle"></div>
      </div>

      <!-- 스켈레톤 타입 -->
      <div v-else-if="type === 'skeleton'" class="app-loading__skeleton">
        <div class="app-loading__skeleton-avatar"></div>
        <div class="app-loading__skeleton-content">
          <div 
            v-for="(_, index) in skeletonLines" 
            :key="index"
            class="app-loading__skeleton-line"
            :style="{ width: index === skeletonLines.length - 1 ? '60%' : '100%' }"
          ></div>
        </div>
      </div>

      <!-- 로딩 텍스트 -->
      <div v-if="text" class="app-loading__text">
        {{ text }}
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 기본 로딩 스타일 */
.app-loading {
  /* CSS 변수 */
  --loading-color: var(--el-color-primary);
  --loading-color-secondary: var(--app-text-color-secondary);
  --overlay-bg: rgba(var(--app-surface-color-rgb, 245, 247, 250), var(--overlay-opacity, 0.8));
  --overlay-opacity: 0.8;
  --skeleton-bg: var(--app-border-color-light);
  --skeleton-shimmer: var(--app-border-color-lighter);
  
  display: flex;
  align-items: center;
  justify-content: center;
  
  color: var(--loading-color);
}

/* 오버레이 모드 */
.app-loading--overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 100;
}

.app-loading--fullscreen {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2000;
}

.app-loading--inline {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 3rem;
}

/* 오버레이 배경 */
.app-loading__overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--overlay-bg);
  backdrop-filter: blur(2px);
}

/* 로딩 컨테이너 */
.app-loading__container {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--app-spacing-sm);
}

/* 텍스트 위치별 레이아웃 */
.app-loading--text-bottom .app-loading__container,
.app-loading--text-top .app-loading__container {
  flex-direction: column;
}

.app-loading--text-right .app-loading__container {
  flex-direction: row;
}

.app-loading--text-left .app-loading__container {
  flex-direction: row-reverse;
}

.app-loading--text-top .app-loading__container {
  flex-direction: column-reverse;
}

/* 크기 변형 */
.app-loading--small {
  font-size: 0.75rem;
}

.app-loading--medium {
  font-size: 0.875rem;
}

.app-loading--large {
  font-size: 1rem;
}

.app-loading--extra-large {
  font-size: 1.125rem;
}

/* 색상 변형 */
.app-loading--primary {
  --loading-color: var(--el-color-primary);
}

.app-loading--secondary {
  --loading-color: var(--app-text-color-secondary);
}

.app-loading--white {
  --loading-color: #ffffff;
}

.app-loading--dark {
  --loading-color: var(--app-text-color);
}

/* 스피너 스타일 */
.app-loading__spinner {
  width: 2em;
  height: 2em;
}

.app-loading__spinner-circle {
  width: 100%;
  height: 100%;
  transform-origin: center;
}

/* 점 스타일 */
.app-loading__dots {
  display: flex;
  gap: 0.25em;
}

.app-loading__dot {
  width: 0.5em;
  height: 0.5em;
  border-radius: 50%;
  background: currentColor;
}

/* 바 스타일 */
.app-loading__bars {
  display: flex;
  gap: 0.125em;
  align-items: end;
  height: 1.5em;
}

.app-loading__bar {
  width: 0.25em;
  background: currentColor;
  border-radius: 0.125em;
}

/* 펄스 스타일 */
.app-loading__pulse {
  display: flex;
  gap: 0.25em;
}

.app-loading__pulse-circle {
  width: 0.75em;
  height: 0.75em;
  border-radius: 50%;
  background: currentColor;
}

/* 스켈레톤 스타일 */
.app-loading__skeleton {
  display: flex;
  gap: var(--app-spacing-sm);
  width: 100%;
  max-width: 20em;
}

.app-loading__skeleton-avatar {
  width: 2.5em;
  height: 2.5em;
  border-radius: 50%;
  background: var(--skeleton-bg);
  flex-shrink: 0;
}

.app-loading__skeleton-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5em;
}

.app-loading__skeleton-line {
  height: 0.75em;
  background: var(--skeleton-bg);
  border-radius: 0.375em;
}

/* 크기별 스켈레톤 조정 */
.app-loading--small .app-loading__skeleton-avatar {
  width: 2em;
  height: 2em;
}

.app-loading--large .app-loading__skeleton-avatar {
  width: 3em;
  height: 3em;
}

.app-loading--extra-large .app-loading__skeleton-avatar {
  width: 3.5em;
  height: 3.5em;
}

/* 텍스트 스타일 */
.app-loading__text {
  font-size: 0.875em;
  color: var(--loading-color-secondary);
  text-align: center;
  font-weight: 500;
}

/* 애니메이션 - 스피너 */
.app-loading__spinner-circle {
  animation: app-loading-spin var(--animation-duration, 1s) linear infinite;
}

@keyframes app-loading-spin {
  0% {
    transform: rotate(0deg);
    stroke-dashoffset: 31.416;
  }
  50% {
    transform: rotate(180deg);
    stroke-dashoffset: 15.708;
  }
  100% {
    transform: rotate(360deg);
    stroke-dashoffset: 31.416;
  }
}

/* 애니메이션 - 점 */
.app-loading__dot:nth-child(1) { animation: app-loading-bounce var(--animation-duration, 0.8s) infinite 0s; }
.app-loading__dot:nth-child(2) { animation: app-loading-bounce var(--animation-duration, 0.8s) infinite 0.1s; }
.app-loading__dot:nth-child(3) { animation: app-loading-bounce var(--animation-duration, 0.8s) infinite 0.2s; }

@keyframes app-loading-bounce {
  0%, 80%, 100% { transform: scale(0.8); opacity: 0.5; }
  40% { transform: scale(1); opacity: 1; }
}

/* 애니메이션 - 바 */
.app-loading__bar:nth-child(1) { animation: app-loading-bars var(--animation-duration, 1s) infinite 0s; }
.app-loading__bar:nth-child(2) { animation: app-loading-bars var(--animation-duration, 1s) infinite 0.1s; }
.app-loading__bar:nth-child(3) { animation: app-loading-bars var(--animation-duration, 1s) infinite 0.2s; }
.app-loading__bar:nth-child(4) { animation: app-loading-bars var(--animation-duration, 1s) infinite 0.3s; }
.app-loading__bar:nth-child(5) { animation: app-loading-bars var(--animation-duration, 1s) infinite 0.4s; }

@keyframes app-loading-bars {
  0%, 40%, 100% { height: 0.5em; }
  20% { height: 1.5em; }
}

/* 애니메이션 - 펄스 */
.app-loading__pulse-circle:nth-child(1) { animation: app-loading-pulse var(--animation-duration, 1.2s) infinite 0s; }
.app-loading__pulse-circle:nth-child(2) { animation: app-loading-pulse var(--animation-duration, 1.2s) infinite 0.4s; }
.app-loading__pulse-circle:nth-child(3) { animation: app-loading-pulse var(--animation-duration, 1.2s) infinite 0.8s; }

@keyframes app-loading-pulse {
  0%, 60%, 100% { 
    transform: scale(0.8); 
    opacity: 0.3; 
  }
  30% { 
    transform: scale(1.2); 
    opacity: 1; 
  }
}

/* 애니메이션 - 스켈레톤 */
.app-loading__skeleton-avatar,
.app-loading__skeleton-line {
  position: relative;
  overflow: hidden;
}

.app-loading__skeleton-avatar::before,
.app-loading__skeleton-line::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    var(--skeleton-shimmer),
    transparent
  );
  animation: app-loading-shimmer var(--animation-duration, 1.5s) infinite;
}

@keyframes app-loading-shimmer {
  0% { left: -100%; }
  100% { left: 100%; }
}

/* 속도 변형 */
.app-loading--slow {
  --animation-duration: 1.5s;
}

.app-loading--normal {
  --animation-duration: 1s;
}

.app-loading--fast {
  --animation-duration: 0.6s;
}

/* 모션 감소 선호 사용자 지원 */
@media (prefers-reduced-motion: reduce) {
  .app-loading__spinner-circle,
  .app-loading__dot,
  .app-loading__bar,
  .app-loading__pulse-circle,
  .app-loading__skeleton-avatar::before,
  .app-loading__skeleton-line::before {
    animation: none;
  }
  
  .app-loading__spinner-circle {
    stroke-dashoffset: 15.708;
  }
}

/* 다크 모드 최적화 */
.dark-mode .app-loading {
  --overlay-bg: rgba(var(--app-surface-color-rgb, 45, 45, 45), var(--overlay-opacity, 0.8));
  --skeleton-bg: var(--app-border-color);
  --skeleton-shimmer: var(--app-border-color-light);
}
</style>
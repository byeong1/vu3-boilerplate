<script setup lang="ts">
import { computed } from 'vue'

/* Props 정의 */
interface Props {
  /** 카드 변형 */
  variant?: 'default' | 'outlined' | 'elevated' | 'flat'
  /** 카드 크기 */
  size?: 'small' | 'medium' | 'large'
  /** 호버 효과 활성화 */
  hoverable?: boolean
  /** 클릭 가능한 카드 */
  clickable?: boolean
  /** 로딩 상태 */
  loading?: boolean
  /** 비활성화 상태 */
  disabled?: boolean
  /** 패딩 크기 */
  padding?: 'none' | 'small' | 'medium' | 'large'
  /** 헤더 영역 표시 */
  showHeader?: boolean
  /** 푸터 영역 표시 */
  showFooter?: boolean
  /** 그림자 깊이 (0-4) */
  shadowDepth?: 0 | 1 | 2 | 3 | 4
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'medium',
  hoverable: false,
  clickable: false,
  loading: false,
  disabled: false,
  padding: 'medium',
  showHeader: false,
  showFooter: false,
  shadowDepth: 1
})

/* Emits 정의 */
interface Emits {
  click: [event: MouseEvent]
}

const emit = defineEmits<Emits>()

/* 계산된 속성 */
const cardClass = computed(() => {
  const classes = ['app-card']

  // 변형 클래스
  classes.push(`app-card--${props.variant}`)

  // 크기 클래스
  classes.push(`app-card--${props.size}`)

  // 패딩 클래스
  classes.push(`app-card--padding-${props.padding}`)

  // 그림자 클래스
  classes.push(`app-card--shadow-${props.shadowDepth}`)

  // 상태 클래스
  if (props.hoverable) classes.push('app-card--hoverable')
  if (props.clickable) classes.push('app-card--clickable')
  if (props.loading) classes.push('app-card--loading')
  if (props.disabled) classes.push('app-card--disabled')

  return classes
})

const isInteractive = computed(() => props.clickable && !props.disabled && !props.loading)

/* 이벤트 핸들러 */
const handleClick = (event: MouseEvent) => {
  if (!isInteractive.value) return
  emit('click', event)
}

const handleKeydown = (event: KeyboardEvent) => {
  if (!isInteractive.value) return
  
  // Enter 또는 Space 키인 경우에만 처리
  if (event.key === 'Enter' || event.key === ' ') {
    if (event.key === ' ') {
      event.preventDefault() // Space 키의 기본 스크롤 동작 방지
    }
    // MouseEvent와 유사한 구조를 만들어 emit
    const syntheticMouseEvent = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
      view: window
    })
    emit('click', syntheticMouseEvent)
  }
}
</script>

<template>
  <article
    :class="cardClass"
    :role="clickable ? 'button' : 'article'"
    :tabindex="isInteractive ? 0 : undefined"
    :aria-disabled="disabled"
    @click="handleClick"
    @keydown="handleKeydown"
  >
    <!-- 로딩 오버레이 -->
    <div v-if="loading" class="app-card__loading-overlay">
      <div class="app-card__spinner">
        <svg class="app-card__spinner-circle" viewBox="0 0 24 24">
          <circle
            cx="12"
            cy="12"
            r="10"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-dasharray="60"
            stroke-dashoffset="60"
          />
        </svg>
      </div>
    </div>

    <!-- 헤더 영역 -->
    <header v-if="showHeader || $slots.header" class="app-card__header">
      <slot name="header">
        <div class="app-card__header-content">
          <slot name="title" />
          <slot name="actions" />
        </div>
      </slot>
    </header>

    <!-- 메인 컨텐츠 영역 -->
    <main class="app-card__content">
      <slot />

      <!-- 빈 상태 -->
      <div v-if="!$slots.default" class="app-card__empty">
        <slot name="empty">
          <p class="app-card__empty-text">내용이 없습니다</p>
        </slot>
      </div>
    </main>

    <!-- 푸터 영역 -->
    <footer v-if="showFooter || $slots.footer" class="app-card__footer">
      <slot name="footer" />
    </footer>
  </article>
</template>

<style scoped>
/* 기본 카드 스타일 */
.app-card {
  /* CSS 변수 */
  --card-bg: var(--app-surface-color);
  --card-border: 1px solid var(--app-border-color);
  --card-border-radius: calc(var(--app-spacing-sm) * 1.5);
  --card-transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);

  position: relative;
  display: flex;
  flex-direction: column;

  background: var(--card-bg);
  border: var(--card-border);
  border-radius: var(--card-border-radius);

  transition: var(--card-transition);

  /* 기본 overflow 설정 */
  overflow: hidden;

  /* 포커스 스타일 */
  &:focus-visible {
    outline: 2px solid var(--el-color-primary);
    outline-offset: 2px;
  }
}

/* 변형 스타일 */
.app-card--outlined {
  background: transparent;
  border: 2px solid var(--app-border-color);
}

.app-card--elevated {
  border: none;
  box-shadow: var(--app-box-shadow-base);
}

.app-card--flat {
  border: none;
  background: var(--app-bg-color);
  box-shadow: none;
}

/* 크기 변형 */
.app-card--small {
  --card-border-radius: var(--app-spacing-sm);
  min-height: 120px;
}

.app-card--medium {
  min-height: 160px;
}

.app-card--large {
  min-height: 240px;
}

/* 패딩 변형 */
.app-card--padding-none .app-card__content {
  padding: 0;
}

.app-card--padding-small .app-card__content {
  padding: var(--app-spacing-sm);
}

.app-card--padding-medium .app-card__content {
  padding: var(--app-spacing-md);
}

.app-card--padding-large .app-card__content {
  padding: var(--app-spacing-lg);
}

/* 그림자 변형 */
.app-card--shadow-0 {
  box-shadow: none;
}

.app-card--shadow-1 {
  box-shadow: var(--app-box-shadow-light);
}

.app-card--shadow-2 {
  box-shadow: var(--app-box-shadow-base);
}

.app-card--shadow-3 {
  box-shadow: var(--app-box-shadow-dark);
}

.app-card--shadow-4 {
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12), 0 4px 16px rgba(0, 0, 0, 0.08);
}

/* 상호작용 상태 */
.app-card--hoverable:hover {
  transform: translateY(-2px);
  box-shadow: var(--app-box-shadow-dark);
}

.app-card--clickable {
  cursor: pointer;
  user-select: none;

  &:hover {
    transform: translateY(-1px);
    box-shadow: var(--app-box-shadow-base);
  }

  &:active {
    transform: translateY(0);
    box-shadow: var(--app-box-shadow-light);
  }
}

.app-card--disabled {
  opacity: 0.6;
  cursor: not-allowed;
  pointer-events: none;
}

.app-card--loading {
  pointer-events: none;
}

/* 로딩 오버레이 */
.app-card__loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  background: rgba(var(--app-surface-color-rgb, 245, 247, 250), 0.8);
  backdrop-filter: blur(2px);

  z-index: 1;
}

.app-card__spinner {
  width: 2rem;
  height: 2rem;
  color: var(--el-color-primary);
}

.app-card__spinner-circle {
  width: 100%;
  height: 100%;
  animation: app-card-spin 1s linear infinite;
}

@keyframes app-card-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* 헤더 스타일 */
.app-card__header {
  flex-shrink: 0;
  padding: var(--app-spacing-md) var(--app-spacing-md) var(--app-spacing-sm);
  border-bottom: 1px solid var(--app-border-color-lighter);
}

.app-card__header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--app-spacing-sm);
}

/* 메인 컨텐츠 */
.app-card__content {
  flex: 1;
  padding: var(--app-spacing-md);

  /* 스크롤 가능한 컨텐츠 */
  overflow-y: auto;

  /* 스크롤바 스타일링 */
  scrollbar-width: thin;
  scrollbar-color: var(--app-border-color) transparent;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: var(--app-border-color);
    border-radius: 2px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: var(--app-text-color-secondary);
  }
}

/* 푸터 스타일 */
.app-card__footer {
  flex-shrink: 0;
  padding: var(--app-spacing-sm) var(--app-spacing-md) var(--app-spacing-md);
  border-top: 1px solid var(--app-border-color-lighter);

  background: var(--app-bg-color);
}

/* 빈 상태 */
.app-card__empty {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 120px;

  color: var(--app-text-color-secondary);
}

.app-card__empty-text {
  margin: 0;
  font-size: 0.875rem;
  text-align: center;
}

/* 터치 디바이스 최적화 */
@media (pointer: coarse) {
  .app-card--clickable:active {
    transform: scale(0.98);
  }
}

/* 고대비 모드 지원 */
@media (prefers-contrast: high) {
  .app-card {
    --card-border: 2px solid var(--app-border-color);
  }
}

/* 모션 감소 선호 사용자 지원 */
@media (prefers-reduced-motion: reduce) {
  .app-card {
    --card-transition: none;
  }

  .app-card__spinner-circle {
    animation: none;
  }

  .app-card--hoverable:hover,
  .app-card--clickable:hover,
  .app-card--clickable:active {
    transform: none;
  }
}

/* 다크 모드 최적화 */
.dark-mode .app-card {
  --card-bg: var(--app-surface-color);
  --card-border: 1px solid var(--app-border-color);
}

.dark-mode .app-card--flat {
  background: var(--app-bg-color);
}

.dark-mode .app-card__loading-overlay {
  background: rgba(var(--app-surface-color-rgb, 45, 45, 45), 0.8);
}

/* 작은 화면 최적화 */
@media (max-width: 374px) {
  .app-card--padding-medium .app-card__content,
  .app-card__header,
  .app-card__footer {
    padding-left: var(--app-spacing-sm);
    padding-right: var(--app-spacing-sm);
  }
}
</style>

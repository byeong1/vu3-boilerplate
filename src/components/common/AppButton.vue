<script setup lang="ts">
import { Loading } from '@element-plus/icons-vue'
import { ElButton, ElIcon } from 'element-plus'
import { computed } from 'vue'

/* Element Plus 스타일 */
import 'element-plus/es/components/button/style/css'
import 'element-plus/es/components/icon/style/css'

/* Props 정의 */
interface Props {
  /** 버튼 크기 */
  size?: 'small' | 'medium' | 'large'
  /** 버튼 변형 */
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'text' | 'ghost'
  /** 로딩 상태 */
  loading?: boolean
  /** 비활성화 상태 */
  disabled?: boolean
  /** 아이콘 (Vue 컴포넌트) */
  icon?: any
  /** 아이콘 위치 */
  iconPosition?: 'left' | 'right'
  /** 전체 너비 사용 */
  fullWidth?: boolean
  /** 둥근 모서리 */
  round?: boolean
  /** 원형 버튼 (아이콘 전용) */
  circle?: boolean
  /** HTML 타입 */
  type?: 'button' | 'submit' | 'reset'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'medium',
  variant: 'primary',
  loading: false,
  disabled: false,
  iconPosition: 'left',
  fullWidth: false,
  round: false,
  circle: false,
  type: 'button'
})

/* Emits 정의 */
interface Emits {
  click: [event: MouseEvent]
}

const emit = defineEmits<Emits>()

/* 계산된 속성 */
const elementPlusType = computed((): '' | 'default' | 'text' | 'primary' | 'success' | 'warning' | 'info' | 'danger' => {
  const typeMap: Record<string, '' | 'default' | 'text' | 'primary' | 'success' | 'warning' | 'info' | 'danger'> = {
    primary: 'primary',
    secondary: 'default',
    success: 'success',
    warning: 'warning',
    danger: 'danger',
    text: 'text',
    ghost: 'default'
  }
  return typeMap[props.variant] || 'default'
})

const buttonClass = computed(() => {
  const classes = ['app-button']

  // 크기 클래스
  classes.push(`app-button--${props.size}`)

  // 변형 클래스
  classes.push(`app-button--${props.variant}`)

  // 상태 클래스
  if (props.loading) classes.push('app-button--loading')
  if (props.disabled) classes.push('app-button--disabled')
  if (props.fullWidth) classes.push('app-button--full-width')
  if (props.round) classes.push('app-button--round')
  if (props.circle) classes.push('app-button--circle')

  return classes
})

const isDisabled = computed(() => props.disabled || props.loading)

/* 이벤트 핸들러 */
const handleClick = (event: MouseEvent) => {
  if (isDisabled.value) return
  emit('click', event)
}
</script>

<template>
  <ElButton
    :type="elementPlusType"
    :size="size === 'medium' ? 'default' : size"
    :loading="loading"
    :disabled="isDisabled"
    :round="round"
    :circle="circle"
    :class="buttonClass"
    @click="handleClick"
  >
    <!-- 아이콘 (왼쪽) -->
    <template v-if="icon && iconPosition === 'left' && !loading">
      <ElIcon class="app-button__icon app-button__icon--left">
        <component :is="icon" />
      </ElIcon>
    </template>

    <!-- 로딩 아이콘 -->
    <template v-if="loading">
      <ElIcon class="app-button__icon app-button__loading-icon">
        <Loading />
      </ElIcon>
    </template>

    <!-- 버튼 텍스트 -->
    <span v-if="$slots.default && !circle" class="app-button__text">
      <slot />
    </span>

    <!-- 아이콘 (오른쪽) -->
    <template v-if="icon && iconPosition === 'right' && !loading">
      <ElIcon class="app-button__icon app-button__icon--right">
        <component :is="icon" />
      </ElIcon>
    </template>

    <!-- 원형 버튼용 아이콘 -->
    <template v-if="circle && icon && !loading">
      <ElIcon class="app-button__circle-icon">
        <component :is="icon" />
      </ElIcon>
    </template>
  </ElButton>
</template>

<style scoped>
/* 기본 버튼 스타일 */
.app-button {
  /* CSS 변수 활용 */
  --button-padding-x: var(--app-spacing-md);
  --button-padding-y: var(--app-spacing-sm);
  --button-border-radius: var(--app-spacing-sm);
  --button-font-weight: 500;
  --button-transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--app-spacing-xs);

  font-weight: var(--button-font-weight);
  border-radius: var(--button-border-radius);
  transition: var(--button-transition);

  /* 터치 타겟 최적화 */
  min-height: var(--app-touch-target-min);

  /* 포커스 스타일 */
  &:focus-visible {
    outline: 2px solid var(--el-color-primary);
    outline-offset: 2px;
  }
}

/* 크기 변형 */
.app-button--small {
  --button-padding-x: var(--app-spacing-sm);
  --button-padding-y: var(--app-spacing-xs);
  font-size: 0.875rem;
  min-height: calc(var(--app-touch-target-min) - 8px);
}

.app-button--medium {
  --button-padding-x: var(--app-spacing-md);
  --button-padding-y: var(--app-spacing-sm);
  font-size: 0.875rem;
}

.app-button--large {
  --button-padding-x: var(--app-spacing-lg);
  --button-padding-y: var(--app-spacing-md);
  font-size: 1rem;
  min-height: var(--app-touch-target-comfortable);
}

/* 변형 스타일 */
.app-button--ghost {
  background: transparent;
  border: 1px solid var(--app-border-color);
  color: var(--app-text-color);
}

.app-button--ghost:hover {
  background: var(--app-hover-color, rgba(0, 0, 0, 0.05));
  border-color: var(--el-color-primary);
}

.app-button--ghost:active {
  background: var(--app-active-color, rgba(0, 0, 0, 0.1));
}

/* 전체 너비 */
.app-button--full-width {
  width: 100%;
}

/* 원형 버튼 */
.app-button--circle {
  width: var(--app-touch-target-min);
  height: var(--app-touch-target-min);
  padding: 0;
  border-radius: 50%;
}

.app-button--circle.app-button--large {
  width: var(--app-touch-target-comfortable);
  height: var(--app-touch-target-comfortable);
}

/* 아이콘 스타일 */
.app-button__icon {
  font-size: 1.125rem;

  &--left {
    margin-right: calc(var(--app-spacing-xs) / -2);
  }

  &--right {
    margin-left: calc(var(--app-spacing-xs) / -2);
  }
}

.app-button__circle-icon {
  font-size: 1.25rem;
}

.app-button__loading-icon {
  font-size: 1rem;
  animation: rotate 1s linear infinite;
}

.app-button__text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 로딩 애니메이션 */
@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* 터치 디바이스 최적화 */
@media (pointer: coarse) {
  .app-button {
    min-height: var(--app-touch-target-min);
  }

  .app-button--large {
    min-height: var(--app-touch-target-comfortable);
  }

  /* 터치시 시각적 피드백 */
  .app-button:active {
    transform: scale(0.98);
  }
}

/* 고대비 모드 지원 */
@media (prefers-contrast: high) {
  .app-button {
    border-width: 2px;
  }
}

/* 모션 감소 선호 사용자 지원 */
@media (prefers-reduced-motion: reduce) {
  .app-button {
    --button-transition: none;
  }

  .app-button__loading-icon {
    animation: none;
  }
}

/* 다크 모드 최적화 */
.dark-mode .app-button--ghost {
  border-color: var(--app-border-color);
  color: var(--app-text-color);
}

.dark-mode .app-button--ghost:hover {
  background: rgba(255, 255, 255, 0.05);
  border-color: var(--el-color-primary);
}

.dark-mode .app-button--ghost:active {
  background: rgba(255, 255, 255, 0.1);
}
</style>

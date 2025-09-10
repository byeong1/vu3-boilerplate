<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { ElInput, ElIcon } from 'element-plus'
import { View, Hide, CircleClose } from '@element-plus/icons-vue'

/* Element Plus 스타일 */
import 'element-plus/es/components/input/style/css'
import 'element-plus/es/components/icon/style/css'

/* Props 정의 */
interface Props {
  /** 입력값 */
  modelValue?: string | number
  /** 입력 타입 */
  type?: 'text' | 'password' | 'email' | 'tel' | 'url' | 'number' | 'search'
  /** 라벨 */
  label?: string
  /** 플레이스홀더 */
  placeholder?: string
  /** 도움말 텍스트 */
  helperText?: string
  /** 에러 메시지 */
  errorMessage?: string
  /** 크기 */
  size?: 'small' | 'medium' | 'large'
  /** 비활성화 상태 */
  disabled?: boolean
  /** 읽기 전용 */
  readonly?: boolean
  /** 필수 입력 */
  required?: boolean
  /** 지우기 버튼 표시 */
  clearable?: boolean
  /** 비밀번호 표시/숨기기 토글 */
  showPassword?: boolean
  /** 최대 길이 */
  maxlength?: number
  /** 글자 수 표시 */
  showWordLimit?: boolean
  /** 앞 아이콘 */
  prefixIcon?: any
  /** 뒤 아이콘 */
  suffixIcon?: any
  /** 전체 너비 사용 */
  fullWidth?: boolean
  /** 자동 포커스 */
  autofocus?: boolean
  /** 자동완성 */
  autocomplete?: string
  /** 패턴 (정규식) */
  pattern?: string
  /** 최솟값 (number 타입) */
  min?: number
  /** 최댓값 (number 타입) */
  max?: number
  /** 스텝 (number 타입) */
  step?: number
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  type: 'text',
  size: 'medium',
  disabled: false,
  readonly: false,
  required: false,
  clearable: false,
  showPassword: false,
  showWordLimit: false,
  fullWidth: false,
  autofocus: false,
  autocomplete: 'off'
})

/* Emits 정의 */
interface Emits {
  'update:modelValue': [value: string | number]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  change: [value: string | number]
  input: [value: string | number]
  clear: []
  keydown: [event: KeyboardEvent]
  keyup: [event: KeyboardEvent]
}

const emit = defineEmits<Emits>()

/* 반응형 상태 */
const inputRef = ref<InstanceType<typeof ElInput>>()
const isFocused = ref(false)
const showPasswordToggle = ref(false)

/* 계산된 속성 */
const inputValue = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const hasError = computed(() => !!props.errorMessage)

const hasHelper = computed(() => !!props.helperText && !hasError.value)

const inputClass = computed(() => {
  const classes = ['app-input']
  
  // 크기 클래스
  classes.push(`app-input--${props.size}`)
  
  // 상태 클래스
  if (hasError.value) classes.push('app-input--error')
  if (props.disabled) classes.push('app-input--disabled')
  if (props.readonly) classes.push('app-input--readonly')
  if (props.required) classes.push('app-input--required')
  if (props.fullWidth) classes.push('app-input--full-width')
  if (isFocused.value) classes.push('app-input--focused')
  
  return classes
})

const inputType = computed(() => {
  if (props.type === 'password') {
    return showPasswordToggle.value ? 'text' : 'password'
  }
  return props.type
})

const shouldShowClear = computed(() => {
  return props.clearable && 
         !props.disabled && 
         !props.readonly && 
         inputValue.value !== '' &&
         isFocused.value
})

const shouldShowPassword = computed(() => {
  return props.showPassword && props.type === 'password'
})

const characterCount = computed(() => {
  const value = String(inputValue.value)
  return value.length
})

/* 메서드 */
const focus = () => {
  inputRef.value?.focus()
}

const blur = () => {
  inputRef.value?.blur()
}

const select = () => {
  inputRef.value?.select()
}

const clear = () => {
  inputValue.value = ''
  emit('clear')
  focus()
}

const togglePasswordVisibility = () => {
  showPasswordToggle.value = !showPasswordToggle.value
}

/* 이벤트 핸들러 */
const handleFocus = (event: FocusEvent) => {
  isFocused.value = true
  emit('focus', event)
}

const handleBlur = (event: FocusEvent) => {
  isFocused.value = false
  emit('blur', event)
}

const handleChange = (value: string | number) => {
  emit('change', value)
}

const handleInput = (value: string | number) => {
  emit('input', value)
}

const handleKeydown = (event: Event | KeyboardEvent) => {
  if (event instanceof KeyboardEvent) {
    emit('keydown', event)
  }
}

const handleKeyup = (event: Event | KeyboardEvent) => {
  if (event instanceof KeyboardEvent) {
    emit('keyup', event)
  }
}

/* 컴포넌트 노출 */
defineExpose({
  focus,
  blur,
  select,
  clear
})

/* 감시자 */
watch(() => props.autofocus, (autofocus) => {
  if (autofocus) {
    focus()
  }
}, { immediate: true })
</script>

<template>
  <div :class="inputClass">
    <!-- 라벨 -->
    <label 
      v-if="label" 
      class="app-input__label"
      :class="{ 'app-input__label--required': required }"
    >
      {{ label }}
      <span v-if="required" class="app-input__required-mark" aria-label="필수">*</span>
    </label>

    <!-- 입력 필드 컨테이너 -->
    <div class="app-input__wrapper">
      <ElInput
        ref="inputRef"
        v-model="inputValue"
        :type="inputType"
        :size="size === 'medium' ? 'default' : size"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :maxlength="maxlength"
        :show-word-limit="showWordLimit"
        :autocomplete="autocomplete as any"
        :pattern="pattern"
        :min="min"
        :max="max"
        :step="step"
        class="app-input__field"
        @focus="handleFocus"
        @blur="handleBlur"
        @change="handleChange"
        @input="handleInput"
        @keydown="handleKeydown"
        @keyup="handleKeyup"
      >
        <!-- 앞 아이콘 슬롯 -->
        <template v-if="prefixIcon" #prefix>
          <ElIcon class="app-input__prefix-icon">
            <component :is="prefixIcon" />
          </ElIcon>
        </template>

        <!-- 뒤 아이콘 슬롯 -->
        <template #suffix>
          <div class="app-input__suffix">
            <!-- 지우기 버튼 -->
            <ElIcon
              v-if="shouldShowClear"
              class="app-input__clear-icon"
              @click="clear"
            >
              <CircleClose />
            </ElIcon>

            <!-- 비밀번호 표시/숨기기 토글 -->
            <ElIcon
              v-if="shouldShowPassword"
              class="app-input__password-icon"
              @click="togglePasswordVisibility"
            >
              <View v-if="!showPasswordToggle" />
              <Hide v-else />
            </ElIcon>

            <!-- 커스텀 뒤 아이콘 -->
            <ElIcon v-if="suffixIcon" class="app-input__suffix-icon">
              <component :is="suffixIcon" />
            </ElIcon>
          </div>
        </template>
      </ElInput>
    </div>

    <!-- 도움말/에러 메시지 영역 -->
    <div class="app-input__footer">
      <!-- 에러 메시지 -->
      <p v-if="hasError" class="app-input__error" role="alert">
        {{ errorMessage }}
      </p>

      <!-- 도움말 텍스트 -->
      <p v-else-if="hasHelper" class="app-input__helper">
        {{ helperText }}
      </p>

      <!-- 글자 수 (showWordLimit이 false이고 maxlength가 있을 때만) -->
      <div 
        v-if="maxlength && !showWordLimit" 
        class="app-input__counter"
        :class="{ 'app-input__counter--warning': characterCount > maxlength * 0.8 }"
      >
        {{ characterCount }} / {{ maxlength }}
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 기본 입력 필드 스타일 */
.app-input {
  /* CSS 변수 */
  --input-border-color: var(--app-border-color);
  --input-border-color-focus: var(--el-color-primary);
  --input-border-color-error: var(--app-danger-color);
  --input-text-color: var(--app-text-color);
  --input-placeholder-color: var(--app-text-color-placeholder);
  --input-bg-color: var(--app-bg-color);
  --input-border-radius: var(--app-spacing-sm);
  --input-transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--app-spacing-xs);
}

/* 크기 변형 */
.app-input--small {
  font-size: 0.875rem;
}

.app-input--medium {
  font-size: 0.875rem;
}

.app-input--large {
  font-size: 1rem;
}

/* 상태 변형 */
.app-input--full-width {
  width: 100%;
}

.app-input--error .app-input__field {
  border-color: var(--input-border-color-error);
}

.app-input--focused .app-input__field {
  border-color: var(--input-border-color-focus);
  box-shadow: 0 0 0 2px rgba(var(--el-color-primary-rgb, 64, 158, 255), 0.2);
}

.app-input--disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.app-input--readonly .app-input__field {
  background-color: var(--app-border-color-extra-light);
}

/* 라벨 스타일 */
.app-input__label {
  display: flex;
  align-items: center;
  gap: var(--app-spacing-xs);
  
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--app-text-color);
  margin-bottom: calc(var(--app-spacing-xs) / 2);
  
  cursor: pointer;
}

.app-input__label--required {
  color: var(--app-text-color);
}

.app-input__required-mark {
  color: var(--app-danger-color);
  font-size: 1rem;
  line-height: 1;
}

/* 입력 필드 래퍼 */
.app-input__wrapper {
  position: relative;
}

/* 입력 필드 */
.app-input__field {
  width: 100%;
  
  :deep(.el-input__wrapper) {
    background-color: var(--input-bg-color);
    border: 1px solid var(--input-border-color);
    border-radius: var(--input-border-radius);
    transition: var(--input-transition);
    
    min-height: var(--app-touch-target-min);
  }
  
  :deep(.el-input__inner) {
    color: var(--input-text-color);
    font-size: inherit;
    
    &::placeholder {
      color: var(--input-placeholder-color);
    }
  }
  
  /* 포커스 상태 */
  :deep(.el-input__wrapper.is-focus) {
    border-color: var(--input-border-color-focus);
    box-shadow: 0 0 0 2px rgba(var(--el-color-primary-rgb, 64, 158, 255), 0.2);
  }
  
  /* 에러 상태 */
  &.is-error :deep(.el-input__wrapper) {
    border-color: var(--input-border-color-error);
  }
  
  /* 호버 상태 */
  :deep(.el-input__wrapper:hover) {
    border-color: var(--input-border-color-focus);
  }
}

/* 아이콘 스타일 */
.app-input__suffix {
  display: flex;
  align-items: center;
  gap: var(--app-spacing-xs);
}

.app-input__prefix-icon,
.app-input__suffix-icon {
  color: var(--app-text-color-secondary);
}

.app-input__clear-icon,
.app-input__password-icon {
  color: var(--app-text-color-secondary);
  cursor: pointer;
  transition: color 0.2s;
  
  &:hover {
    color: var(--app-text-color);
  }
}

/* 푸터 영역 */
.app-input__footer {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--app-spacing-sm);
  min-height: 1.25rem;
}

/* 에러 메시지 */
.app-input__error {
  flex: 1;
  margin: 0;
  font-size: 0.75rem;
  color: var(--app-danger-color);
  line-height: 1.25;
}

/* 도움말 텍스트 */
.app-input__helper {
  flex: 1;
  margin: 0;
  font-size: 0.75rem;
  color: var(--app-text-color-secondary);
  line-height: 1.25;
}

/* 글자 수 카운터 */
.app-input__counter {
  flex-shrink: 0;
  font-size: 0.75rem;
  color: var(--app-text-color-secondary);
  line-height: 1.25;
}

.app-input__counter--warning {
  color: var(--app-warning-color);
}

/* 터치 디바이스 최적화 */
@media (pointer: coarse) {
  .app-input__field :deep(.el-input__wrapper) {
    min-height: var(--app-touch-target-min);
  }
}

/* 작은 화면 최적화 */
@media (max-width: 374px) {
  .app-input--large {
    font-size: 1rem;
  }
  
  .app-input__field :deep(.el-input__wrapper) {
    min-height: var(--app-touch-target-comfortable);
  }
}

/* 고대비 모드 지원 */
@media (prefers-contrast: high) {
  .app-input__field :deep(.el-input__wrapper) {
    border-width: 2px;
  }
}

/* 모션 감소 선호 사용자 지원 */
@media (prefers-reduced-motion: reduce) {
  .app-input {
    --input-transition: none;
  }
}

/* 다크 모드 최적화 */
.dark-mode .app-input {
  --input-bg-color: var(--app-surface-color);
  --input-border-color: var(--app-border-color);
}

.dark-mode .app-input--readonly .app-input__field :deep(.el-input__wrapper) {
  background-color: rgba(var(--app-surface-color-rgb, 45, 45, 45), 0.6);
}
</style>
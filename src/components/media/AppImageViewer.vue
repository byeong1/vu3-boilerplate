<script setup lang="ts">
import { Close, Download, FullScreen, RefreshLeft, RefreshRight, ZoomIn, ZoomOut } from '@element-plus/icons-vue'
import { ElTooltip } from 'element-plus'
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'

/* Element Plus 스타일 */
import 'element-plus/es/components/icon/style/css'
import 'element-plus/es/components/tooltip/style/css'

import AppButton from '../common/AppButton.vue'
import AppLoading from '../common/AppLoading.vue'

/* 타입 정의 */
export interface ImageViewerImage {
  /** 이미지 URL */
  src: string
  /** 썸네일 URL (선택적) */
  thumbnail?: string
  /** 이미지 제목 */
  title?: string
  /** 이미지 설명 */
  description?: string
  /** 대체 텍스트 */
  alt?: string
}

/* Props 정의 */
interface Props {
  /** 이미지 또는 이미지 배열 */
  images: ImageViewerImage | ImageViewerImage[]
  /** 현재 이미지 인덱스 */
  currentIndex?: number
  /** 표시 모드 */
  mode?: 'inline' | 'modal' | 'fullscreen'
  /** 썸네일 표시 */
  showThumbnails?: boolean
  /** 툴바 표시 */
  showToolbar?: boolean
  /** 네비게이션 화살표 표시 */
  showNavigation?: boolean
  /** 확대/축소 가능 */
  zoomable?: boolean
  /** 회전 가능 */
  rotatable?: boolean
  /** 다운로드 가능 */
  downloadable?: boolean
  /** 최대 확대 배율 */
  maxZoom?: number
  /** 최소 확대 배율 */
  minZoom?: number
  /** 확대/축소 단계 */
  zoomStep?: number
  /** 자동 맞춤 */
  autoFit?: boolean
  /** 배경 색상 (fullscreen/modal 모드) */
  backgroundColor?: string
  /** 클릭 시 닫기 (modal 모드) */
  closeOnClickModal?: boolean
  /** ESC 키로 닫기 */
  closeOnPressEscape?: boolean
  /** 키보드 네비게이션 */
  keyboardNavigation?: boolean
  /** 로딩 표시 */
  loading?: boolean
  /** 에러 이미지 */
  errorImage?: string
  /** 플레이스홀더 이미지 */
  placeholderImage?: string
}

const props = withDefaults(defineProps<Props>(), {
  currentIndex: 0,
  mode: 'inline',
  showThumbnails: true,
  showToolbar: true,
  showNavigation: true,
  zoomable: true,
  rotatable: true,
  downloadable: false,
  maxZoom: 5,
  minZoom: 0.1,
  zoomStep: 0.2,
  autoFit: true,
  backgroundColor: 'rgba(0, 0, 0, 0.8)',
  closeOnClickModal: true,
  closeOnPressEscape: true,
  keyboardNavigation: true,
  loading: false
})

/* Emits 정의 */
interface Emits {
  'update:currentIndex': [index: number]
  'change': [index: number, image: ImageViewerImage]
  'zoom': [scale: number, image: ImageViewerImage]
  'rotate': [angle: number, image: ImageViewerImage]
  'download': [image: ImageViewerImage]
  'close': []
  'error': [error: Event, image: ImageViewerImage]
  'load': [image: ImageViewerImage]
}

const emit = defineEmits<Emits>()

/* 반응형 상태 */
const imageViewerRef = ref<HTMLDivElement>()
const imageRef = ref<HTMLImageElement>()
const currentImageIndex = ref(props.currentIndex)
const zoomScale = ref(1)
const rotateAngle = ref(0)
const imageLoading = ref(false)
const imageError = ref(false)
const isDragging = ref(false)
const dragStart = ref({ x: 0, y: 0 })
const imagePosition = ref({ x: 0, y: 0 })

/* 계산된 속성 */
const imageList = computed(() => {
  return Array.isArray(props.images) ? props.images : [props.images]
})

const currentImage = computed(() => {
  return imageList.value[currentImageIndex.value] || imageList.value[0]
})

const hasMultipleImages = computed(() => {
  return imageList.value.length > 1
})

const canPrevious = computed(() => {
  return hasMultipleImages.value && currentImageIndex.value > 0
})

const canNext = computed(() => {
  return hasMultipleImages.value && currentImageIndex.value < imageList.value.length - 1
})

const viewerClass = computed(() => {
  const classes = ['app-image-viewer']

  classes.push(`app-image-viewer--${props.mode}`)

  if (isDragging.value) classes.push('app-image-viewer--dragging')
  if (props.loading || imageLoading.value) classes.push('app-image-viewer--loading')
  if (imageError.value) classes.push('app-image-viewer--error')

  return classes
})

const imageStyle = computed(() => {
  return {
    transform: `scale(${zoomScale.value}) rotate(${rotateAngle.value}deg) translate(${imagePosition.value.x}px, ${imagePosition.value.y}px)`,
    transition: isDragging.value ? 'none' : 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: isDragging.value ? 'grabbing' : (zoomScale.value > 1 ? 'grab' : 'default')
  }
})

const modalStyle = computed(() => {
  if (props.mode !== 'modal' && props.mode !== 'fullscreen') return {}

  return {
    backgroundColor: props.backgroundColor
  }
})

/* 메서드 */
const zoomIn = () => {
  if (!props.zoomable) return
  const newScale = Math.min(zoomScale.value + props.zoomStep, props.maxZoom)
  zoomScale.value = newScale
  emit('zoom', newScale, currentImage.value)
}

const zoomOut = () => {
  if (!props.zoomable) return
  const newScale = Math.max(zoomScale.value - props.zoomStep, props.minZoom)
  zoomScale.value = newScale
  emit('zoom', newScale, currentImage.value)
}

const resetZoom = () => {
  zoomScale.value = 1
  imagePosition.value = { x: 0, y: 0 }
  emit('zoom', 1, currentImage.value)
}

const rotateLeft = () => {
  if (!props.rotatable) return
  rotateAngle.value -= 90
  emit('rotate', rotateAngle.value, currentImage.value)
}

const rotateRight = () => {
  if (!props.rotatable) return
  rotateAngle.value += 90
  emit('rotate', rotateAngle.value, currentImage.value)
}


const fitToContainer = () => {
  if (!imageRef.value || !imageViewerRef.value) return

  const container = imageViewerRef.value.querySelector('.app-image-viewer__content') as HTMLElement
  if (!container) return

  const containerRect = container.getBoundingClientRect()
  const imageRect = imageRef.value.getBoundingClientRect()

  const scaleX = containerRect.width / imageRect.width
  const scaleY = containerRect.height / imageRect.height
  const scale = Math.min(scaleX, scaleY, 1)

  zoomScale.value = scale
  imagePosition.value = { x: 0, y: 0 }
}

const previous = () => {
  if (!canPrevious.value) return
  currentImageIndex.value--
  resetView()
  emit('update:currentIndex', currentImageIndex.value)
  emit('change', currentImageIndex.value, currentImage.value)
}

const next = () => {
  if (!canNext.value) return
  currentImageIndex.value++
  resetView()
  emit('update:currentIndex', currentImageIndex.value)
  emit('change', currentImageIndex.value, currentImage.value)
}

const goToImage = (index: number) => {
  if (index >= 0 && index < imageList.value.length) {
    currentImageIndex.value = index
    resetView()
    emit('update:currentIndex', currentImageIndex.value)
    emit('change', currentImageIndex.value, currentImage.value)
  }
}

const downloadImage = () => {
  if (!props.downloadable) return

  const link = document.createElement('a')
  link.href = currentImage.value.src
  link.download = currentImage.value.title || 'image'
  link.target = '_blank'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  emit('download', currentImage.value)
}

const close = () => {
  emit('close')
}

const resetView = () => {
  zoomScale.value = 1
  rotateAngle.value = 0
  imagePosition.value = { x: 0, y: 0 }
  imageError.value = false
  imageLoading.value = true
}

/* 드래그 이벤트 */
const handleMouseDown = (event: MouseEvent) => {
  if (!props.zoomable || zoomScale.value <= 1) return

  event.preventDefault()
  isDragging.value = true
  dragStart.value = { x: event.clientX, y: event.clientY }

  const initialPosition = { ...imagePosition.value }

  const handleMouseMove = (moveEvent: MouseEvent) => {
    if (!isDragging.value) return

    const deltaX = moveEvent.clientX - dragStart.value.x
    const deltaY = moveEvent.clientY - dragStart.value.y

    imagePosition.value = {
      x: initialPosition.x + deltaX,
      y: initialPosition.y + deltaY
    }
  }

  const handleMouseUp = () => {
    isDragging.value = false
    document.removeEventListener('mousemove', handleMouseMove)
    document.removeEventListener('mouseup', handleMouseUp)
  }

  document.addEventListener('mousemove', handleMouseMove)
  document.addEventListener('mouseup', handleMouseUp)
}

/* 휠 이벤트 (확대/축소) */
const handleWheel = (event: WheelEvent) => {
  if (!props.zoomable) return

  event.preventDefault()
  const delta = event.deltaY > 0 ? -props.zoomStep : props.zoomStep
  const newScale = Math.max(props.minZoom, Math.min(props.maxZoom, zoomScale.value + delta))
  zoomScale.value = newScale
  emit('zoom', newScale, currentImage.value)
}

/* 이미지 로드 이벤트 */
const handleImageLoad = () => {
  imageLoading.value = false
  imageError.value = false

  if (props.autoFit && zoomScale.value === 1) {
    fitToContainer()
  }

  emit('load', currentImage.value)
}

const handleImageError = (event: Event) => {
  imageLoading.value = false
  imageError.value = true
  emit('error', event, currentImage.value)
}

/* 키보드 이벤트 */
const handleKeydown = (event: KeyboardEvent) => {
  if (!props.keyboardNavigation) return

  switch (event.key) {
    case 'Escape':
      if (props.closeOnPressEscape) close()
      break
    case 'ArrowLeft':
      event.preventDefault()
      previous()
      break
    case 'ArrowRight':
      event.preventDefault()
      next()
      break
    case '=':
    case '+':
      event.preventDefault()
      zoomIn()
      break
    case '-':
      event.preventDefault()
      zoomOut()
      break
    case '0':
      event.preventDefault()
      resetZoom()
      break
  }
}

/* 모달 클릭 이벤트 */
const handleModalClick = (event: MouseEvent) => {
  if (!props.closeOnClickModal) return

  const target = event.target as HTMLElement
  if (target.classList.contains('app-image-viewer__overlay')) {
    close()
  }
}

/* 라이프사이클 */
onMounted(() => {
  if (props.keyboardNavigation) {
    document.addEventListener('keydown', handleKeydown)
  }

  resetView()
})

onUnmounted(() => {
  if (props.keyboardNavigation) {
    document.removeEventListener('keydown', handleKeydown)
  }
})

/* 감시자 */
watch(() => props.currentIndex, (newIndex) => {
  if (newIndex !== currentImageIndex.value) {
    currentImageIndex.value = newIndex
    resetView()
  }
})

watch(() => currentImage.value?.src, () => {
  resetView()
})
</script>

<template>
  <div ref="imageViewerRef" :class="viewerClass" :style="modalStyle">
    <!-- 모달/풀스크린 오버레이 -->
    <div
      v-if="mode === 'modal' || mode === 'fullscreen'"
      class="app-image-viewer__overlay"
      @click="handleModalClick"
    />

    <!-- 메인 컨텐츠 -->
    <div class="app-image-viewer__content">
      <!-- 상단 툴바 -->
      <div v-if="showToolbar" class="app-image-viewer__toolbar">
        <div class="app-image-viewer__toolbar-left">
          <span v-if="hasMultipleImages" class="app-image-viewer__counter">
            {{ currentImageIndex + 1 }} / {{ imageList.length }}
          </span>
          <span v-if="currentImage.title" class="app-image-viewer__title">
            {{ currentImage.title }}
          </span>
        </div>

        <div class="app-image-viewer__toolbar-right">
          <!-- 확대 -->
          <ElTooltip v-if="zoomable" content="확대 (+ 키)" placement="bottom">
            <AppButton variant="ghost" :icon="ZoomIn" circle @click="zoomIn" />
          </ElTooltip>

          <!-- 축소 -->
          <ElTooltip v-if="zoomable" content="축소 (- 키)" placement="bottom">
            <AppButton variant="ghost" :icon="ZoomOut" circle @click="zoomOut" />
          </ElTooltip>

          <!-- 원본 크기 -->
          <ElTooltip v-if="zoomable" content="원본 크기 (0 키)" placement="bottom">
            <AppButton variant="ghost" circle @click="resetZoom">
              1:1
            </AppButton>
          </ElTooltip>

          <!-- 좌회전 -->
          <ElTooltip v-if="rotatable" content="좌회전" placement="bottom">
            <AppButton variant="ghost" :icon="RefreshLeft" circle @click="rotateLeft" />
          </ElTooltip>

          <!-- 우회전 -->
          <ElTooltip v-if="rotatable" content="우회전" placement="bottom">
            <AppButton variant="ghost" :icon="RefreshRight" circle @click="rotateRight" />
          </ElTooltip>

          <!-- 다운로드 -->
          <ElTooltip v-if="downloadable" content="다운로드" placement="bottom">
            <AppButton variant="ghost" :icon="Download" circle @click="downloadImage" />
          </ElTooltip>

          <!-- 전체화면 -->
          <ElTooltip v-if="mode !== 'fullscreen'" content="전체화면" placement="bottom">
            <AppButton variant="ghost" :icon="FullScreen" circle />
          </ElTooltip>

          <!-- 닫기 -->
          <ElTooltip v-if="mode !== 'inline'" content="닫기 (ESC)" placement="bottom">
            <AppButton variant="ghost" :icon="Close" circle @click="close" />
          </ElTooltip>
        </div>
      </div>

      <!-- 이미지 컨테이너 -->
      <div class="app-image-viewer__image-container">
        <!-- 네비게이션 화살표 -->
        <div v-if="showNavigation && hasMultipleImages" class="app-image-viewer__navigation">
          <button
            v-if="canPrevious"
            class="app-image-viewer__nav-btn app-image-viewer__nav-btn--prev"
            @click="previous"
            type="button"
            aria-label="이전 이미지"
          >
            <span class="app-image-viewer__nav-arrow">‹</span>
          </button>
          <button
            v-if="canNext"
            class="app-image-viewer__nav-btn app-image-viewer__nav-btn--next"
            @click="next"
            type="button"
            aria-label="다음 이미지"
          >
            <span class="app-image-viewer__nav-arrow">›</span>
          </button>
        </div>

        <!-- 로딩 -->
        <AppLoading
          v-if="loading || imageLoading"
          overlay
          type="spinner"
          text="이미지 로딩 중..."
        />

        <!-- 이미지 -->
        <div class="app-image-viewer__image-wrapper">
          <img
            v-if="!imageError"
            ref="imageRef"
            :src="currentImage.src"
            :alt="currentImage.alt || currentImage.title || '이미지'"
            :style="imageStyle"
            class="app-image-viewer__image"
            @load="handleImageLoad"
            @error="handleImageError"
            @mousedown="handleMouseDown"
            @wheel="handleWheel"
          />

          <!-- 에러 상태 -->
          <div v-else class="app-image-viewer__error">
            <div class="app-image-viewer__error-icon">🖼️</div>
            <p class="app-image-viewer__error-text">
              이미지를 불러올 수 없습니다
            </p>
          </div>
        </div>
      </div>

      <!-- 썸네일 -->
      <div v-if="showThumbnails && hasMultipleImages" class="app-image-viewer__thumbnails">
        <div class="app-image-viewer__thumbnails-wrapper">
          <div
            v-for="(image, index) in imageList"
            :key="index"
            :class="[
              'app-image-viewer__thumbnail',
              { 'app-image-viewer__thumbnail--active': index === currentImageIndex }
            ]"
            @click="goToImage(index)"
          >
            <img
              :src="image.thumbnail || image.src"
              :alt="image.alt || image.title || `썸네일 ${index + 1}`"
              class="app-image-viewer__thumbnail-image"
            />
          </div>
        </div>
      </div>

      <!-- 설명 -->
      <div v-if="currentImage.description" class="app-image-viewer__description">
        <p>{{ currentImage.description }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 기본 이미지 뷰어 스타일 */
.app-image-viewer {
  --viewer-bg: var(--app-bg-color);
  --viewer-border: var(--app-border-color);
  --toolbar-bg: var(--app-surface-color);
  --toolbar-border: var(--app-border-color);
  --thumbnail-size: 60px;
  --nav-btn-size: 48px;

  position: relative;
  width: 100%;
  background: var(--viewer-bg);
  border-radius: var(--app-border-radius);
  overflow: hidden;
}

/* 모드별 스타일 */
.app-image-viewer--inline {
  border: 1px solid var(--viewer-border);
}

.app-image-viewer--modal,
.app-image-viewer--fullscreen {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2000;
  background: var(--viewer-bg);
  border-radius: 0;
}

.app-image-viewer--fullscreen {
  z-index: 2100;
}

/* 오버레이 */
.app-image-viewer__overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  z-index: 1;
}

/* 메인 컨텐츠 */
.app-image-viewer__content {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--viewer-bg);
}

/* 상단 툴바 */
.app-image-viewer__toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--app-spacing-sm) var(--app-spacing-md);
  background: var(--toolbar-bg);
  border-bottom: 1px solid var(--toolbar-border);
  min-height: 60px;
}

.app-image-viewer__toolbar-left {
  display: flex;
  align-items: center;
  gap: var(--app-spacing-md);
  flex: 1;
}

.app-image-viewer__toolbar-right {
  display: flex;
  align-items: center;
  gap: var(--app-spacing-xs);
}

.app-image-viewer__counter {
  font-size: 0.875rem;
  color: var(--app-text-color-secondary);
  font-variant-numeric: tabular-nums;
}

.app-image-viewer__title {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--app-text-color);
}

/* 이미지 컨테이너 */
.app-image-viewer__image-container {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  min-height: 200px;
  background: var(--app-border-color-extra-light);
}

.app-image-viewer__image-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.app-image-viewer__image {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  user-select: none;
  -webkit-user-drag: none;
  display: block;
}

.app-image-viewer--dragging .app-image-viewer__image {
  cursor: grabbing !important;
}

/* 네비게이션 */
.app-image-viewer__navigation {
  position: absolute;
  top: 50%;
  left: var(--app-spacing-md);
  right: var(--app-spacing-md);
  transform: translateY(-50%);
  display: flex;
  justify-content: space-between;
  pointer-events: none;
  z-index: 3;
}

/* 이전 버튼 */
.app-image-viewer__nav-btn--prev {
  align-self: flex-start;
}

/* 다음 버튼 */
.app-image-viewer__nav-btn--next {
  align-self: flex-end;
  margin-left: auto;
}

.app-image-viewer__nav-btn {
  pointer-events: auto;
  width: var(--nav-btn-size);
  height: var(--nav-btn-size);
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  color: white;
  transition: all 0.2s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  outline: none;
}

.app-image-viewer__nav-btn:hover {
  background: rgba(0, 0, 0, 0.8);
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}

.app-image-viewer__nav-btn:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.6);
  outline-offset: 2px;
}

.app-image-viewer__nav-arrow {
  font-size: 1.5rem;
  font-weight: bold;
  line-height: 1;
  user-select: none;
}

/* 썸네일 */
.app-image-viewer__thumbnails {
  padding: var(--app-spacing-md);
  background: var(--toolbar-bg);
  border-top: 1px solid var(--toolbar-border);
}

.app-image-viewer__thumbnails-wrapper {
  display: flex;
  gap: var(--app-spacing-sm);
  overflow-x: auto;
  padding-bottom: var(--app-spacing-xs);
  scrollbar-width: thin;
  scrollbar-color: var(--app-border-color) transparent;
}

.app-image-viewer__thumbnails-wrapper::-webkit-scrollbar {
  height: 4px;
}

.app-image-viewer__thumbnails-wrapper::-webkit-scrollbar-track {
  background: transparent;
}

.app-image-viewer__thumbnails-wrapper::-webkit-scrollbar-thumb {
  background: var(--app-border-color);
  border-radius: 2px;
}

.app-image-viewer__thumbnail {
  flex-shrink: 0;
  width: var(--thumbnail-size);
  height: var(--thumbnail-size);
  border: 2px solid transparent;
  border-radius: var(--app-border-radius);
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s;
}

.app-image-viewer__thumbnail:hover {
  border-color: var(--app-border-color);
  transform: scale(1.05);
}

.app-image-viewer__thumbnail--active {
  border-color: var(--app-primary-color);
}

.app-image-viewer__thumbnail-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 설명 */
.app-image-viewer__description {
  padding: var(--app-spacing-md);
  background: var(--toolbar-bg);
  border-top: 1px solid var(--toolbar-border);
}

.app-image-viewer__description p {
  margin: 0;
  font-size: 0.875rem;
  color: var(--app-text-color-secondary);
  line-height: 1.5;
}

/* 에러 상태 */
.app-image-viewer__error {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--app-spacing-xl);
  color: var(--app-text-color-secondary);
  text-align: center;
}

.app-image-viewer__error-icon {
  font-size: 4rem;
  margin-bottom: var(--app-spacing-md);
  opacity: 0.5;
}

.app-image-viewer__error-text {
  margin: 0;
  font-size: 0.875rem;
}

/* 반응형 디자인 */
@media (max-width: 768px) {
  .app-image-viewer__toolbar {
    padding: var(--app-spacing-xs) var(--app-spacing-sm);
    min-height: 50px;
  }

  .app-image-viewer__toolbar-left {
    gap: var(--app-spacing-sm);
  }

  .app-image-viewer__toolbar-right {
    gap: var(--app-spacing-xs);
  }

  .app-image-viewer__navigation {
    left: var(--app-spacing-sm);
    right: var(--app-spacing-sm);
  }

  .app-image-viewer__nav-btn {
    --nav-btn-size: 44px;
  }

  .app-image-viewer__nav-arrow {
    font-size: 1.25rem;
  }

  .app-image-viewer__thumbnails {
    padding: var(--app-spacing-sm);
  }

  .app-image-viewer__thumbnail {
    --thumbnail-size: 50px;
  }
}

@media (max-width: 480px) {
  .app-image-viewer__toolbar-left .app-image-viewer__title {
    display: none;
  }

  .app-image-viewer__nav-btn {
    --nav-btn-size: 44px;
  }

  .app-image-viewer__nav-arrow {
    font-size: 1.125rem;
  }

  .app-image-viewer__navigation {
    left: var(--app-spacing-xs);
    right: var(--app-spacing-xs);
  }

  .app-image-viewer__thumbnail {
    --thumbnail-size: 45px;
  }
}

/* 다크 모드 최적화 */
.dark-mode .app-image-viewer {
  --toolbar-bg: rgba(var(--app-surface-color-rgb), 0.9);
}

.dark-mode .app-image-viewer--modal,
.dark-mode .app-image-viewer--fullscreen {
  background: rgba(0, 0, 0, 0.95);
}

/* 고대비 모드 지원 */
@media (prefers-contrast: high) {
  .app-image-viewer {
    border-width: 2px;
  }

  .app-image-viewer__toolbar,
  .app-image-viewer__thumbnails,
  .app-image-viewer__description {
    border-width: 2px;
  }
}

/* 모션 감소 선호 사용자 지원 */
@media (prefers-reduced-motion: reduce) {
  .app-image-viewer__image,
  .app-image-viewer__nav-btn,
  .app-image-viewer__thumbnail {
    transition: none;
  }
}
</style>

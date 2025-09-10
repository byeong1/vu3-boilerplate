<script setup lang="ts">
import { useCounterStore } from '#/stores/counter'
import { Document, Lock, Minus, Plus, Refresh, Search, User } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

// 공통 컴포넌트 import
import AppButton from '#/components/common/AppButton.vue'
import AppCard from '#/components/common/AppCard.vue'
import AppLoading from '#/components/common/AppLoading.vue'
import type { TableColumn } from '#/components/data/AppTable.vue'
import AppTable from '#/components/data/AppTable.vue'
import AppInput from '#/components/forms/AppInput.vue'
import type { ImageViewerImage } from '#/components/media/AppImageViewer.vue'
import AppImageViewer from '#/components/media/AppImageViewer.vue'

/* Element Plus 스타일 - 사용하는 컴포넌트만 */
import 'element-plus/es/components/button/style/css'
import 'element-plus/es/components/icon/style/css'
import 'element-plus/es/components/message/style/css'

// Pinia 스토어와 라우터 사용
const counter = useCounterStore()
const router = useRouter()

// 데모용 반응형 상태
const sampleInput = ref('')
const samplePassword = ref('')
const isLoading = ref(false)
const loadingType = ref<'spinner' | 'dots' | 'bars' | 'pulse' | 'skeleton'>('spinner')

// 테이블 데모용 데이터
const tableData = ref([
  { id: 1, name: '홍길동', age: 25, department: '개발팀', email: 'hong@example.com', status: 'active', status_type: 'success' },
  { id: 2, name: '김철수', age: 30, department: '디자인팀', email: 'kim@example.com', status: 'inactive', status_type: 'info' },
  { id: 3, name: '이영희', age: 28, department: '마케팅팀', email: 'lee@example.com', status: 'active', status_type: 'success' },
  { id: 4, name: '박민수', age: 35, department: '개발팀', email: 'park@example.com', status: 'pending', status_type: 'warning' },
  { id: 5, name: '정수진', age: 27, department: '인사팀', email: 'jung@example.com', status: 'active', status_type: 'success' }
])

const tableColumns = ref<TableColumn[]>([
  { key: 'name', label: '이름', sortable: true, width: 120 },
  { key: 'age', label: '나이', type: 'number', sortable: true, width: 80 },
  { key: 'department', label: '부서', width: 120 },
  { key: 'email', label: '이메일', type: 'link', minWidth: 200 },
  { key: 'status', label: '상태', type: 'tag', width: 100 }
])

// 이미지 뷰어 데모용 데이터
const demoImages = ref<ImageViewerImage[]>([
  {
    src: 'https://picsum.photos/800/600?random=1',
    thumbnail: 'https://picsum.photos/200/150?random=1',
    title: '데모 이미지 1',
    description: '아름다운 풍경 사진입니다. 이것은 데모용 이미지입니다.',
    alt: '데모 풍경 이미지'
  },
  {
    src: 'https://picsum.photos/800/600?random=2',
    thumbnail: 'https://picsum.photos/200/150?random=2',
    title: '데모 이미지 2',
    description: '멋진 건축물 사진입니다.',
    alt: '데모 건축물 이미지'
  },
  {
    src: 'https://picsum.photos/800/600?random=3',
    thumbnail: 'https://picsum.photos/200/150?random=3',
    title: '데모 이미지 3',
    description: '자연의 아름다움을 담은 사진입니다.',
    alt: '데모 자연 이미지'
  }
])

const currentImageIndex = ref(0)

// 카운터 데모 함수
const handleCounterDemo = () => {
  ElMessage({
    message: `현재 카운터 값: ${counter.count}, 더블 값: ${counter.doubleCount}`,
    type: 'info',
  })
}

// 로딩 데모 함수
const handleLoadingDemo = () => {
  isLoading.value = true
  setTimeout(() => {
    isLoading.value = false
    ElMessage.success('로딩 완료!')
  }, 3000)
}

// 로딩 타입 변경
const cycleLoadingType = () => {
  const types: Array<typeof loadingType.value> = ['spinner', 'dots', 'bars', 'pulse', 'skeleton']
  const currentIndex = types.indexOf(loadingType.value)
  loadingType.value = types[(currentIndex + 1) % types.length]
}
</script>

<template>
  <div class="home">
    <h1>Vue 3 + TypeScript 보일러플레이트</h1>
    <p class="description">
      공통 컴포넌트 라이브러리 데모
    </p>

    <!-- 공통 컴포넌트 데모 섹션 -->
    <div class="demo-sections">
      <!-- AppCard 데모 -->
      <AppCard
        class="demo-section"
        variant="elevated"
        :show-header="true"
        hoverable
      >
        <template #header>
          <h3>🃏 AppCard 컴포넌트</h3>
        </template>

        <div class="card-demo">
          <p>다양한 변형과 상태를 지원하는 카드 컴포넌트입니다.</p>

          <div class="card-examples">
            <AppCard size="small" variant="outlined">
              <p>작은 카드</p>
            </AppCard>
            <AppCard size="medium" variant="default" clickable @click="ElMessage.info('카드 클릭!')">
              <p>클릭 가능한 카드</p>
            </AppCard>
            <AppCard size="medium" variant="flat" :loading="isLoading">
              <p>로딩 상태 카드</p>
            </AppCard>
          </div>
        </div>
      </AppCard>

      <!-- AppButton 데모 -->
      <AppCard
        class="demo-section"
        variant="elevated"
        :show-header="true"
      >
        <template #header>
          <h3>🔘 AppButton 컴포넌트</h3>
        </template>

        <div class="button-demo">
          <p>다양한 크기, 변형, 상태를 지원하는 버튼 컴포넌트입니다.</p>

          <div class="button-group">
            <AppButton variant="primary" :icon="Plus">
              기본 버튼
            </AppButton>
            <AppButton variant="secondary" size="large" :icon="User">
              큰 버튼
            </AppButton>
            <AppButton variant="ghost" :icon="Search" icon-position="right">
              고스트 버튼
            </AppButton>
            <AppButton
              variant="primary"
              :loading="isLoading"
              @click="handleLoadingDemo"
            >
              로딩 테스트
            </AppButton>
            <AppButton variant="danger" circle :icon="Lock" />
          </div>
        </div>
      </AppCard>

      <!-- AppInput 데모 -->
      <AppCard
        class="demo-section"
        variant="elevated"
        :show-header="true"
      >
        <template #header>
          <h3>📝 AppInput 컴포넌트</h3>
        </template>

        <div class="input-demo">
          <p>다양한 옵션을 지원하는 입력 필드 컴포넌트입니다.</p>

          <div class="input-group">
            <AppInput
              v-model="sampleInput"
              label="사용자 이름"
              placeholder="이름을 입력하세요"
              :prefix-icon="User"
              clearable
              :maxlength="20"
              show-word-limit
              helper-text="최대 20자까지 입력 가능합니다"
            />

            <AppInput
              v-model="samplePassword"
              type="password"
              label="비밀번호"
              placeholder="비밀번호를 입력하세요"
              :prefix-icon="Lock"
              show-password
              required
            />

            <AppInput
              type="search"
              placeholder="검색어를 입력하세요"
              :prefix-icon="Search"
              clearable
              size="large"
            />
          </div>
        </div>
      </AppCard>

      <!-- AppLoading 데모 -->
      <AppCard
        class="demo-section"
        variant="elevated"
        :show-header="true"
      >
        <template #header>
          <h3>⏳ AppLoading 컴포넌트</h3>
        </template>

        <div class="loading-demo">
          <p>다양한 스타일의 로딩 인디케이터를 제공합니다.</p>

          <div class="loading-controls">
            <AppButton
              variant="secondary"
              size="small"
              @click="cycleLoadingType"
            >
              타입 변경: {{ loadingType }}
            </AppButton>
            <AppButton
              variant="primary"
              size="small"
              @click="handleLoadingDemo"
            >
              로딩 테스트 (3초)
            </AppButton>
          </div>

          <div class="loading-examples">
            <div class="loading-item">
              <AppLoading
                :type="loadingType"
                size="small"
                text="작은 크기"
              />
            </div>
            <div class="loading-item">
              <AppLoading
                :type="loadingType"
                size="medium"
                text="보통 크기"
                text-position="right"
              />
            </div>
            <div class="loading-item">
              <AppLoading
                :type="loadingType"
                size="large"
                color="secondary"
                text="큰 크기"
              />
            </div>
          </div>
        </div>
      </AppCard>

      <!-- AppTable 데모 -->
      <AppCard
        class="demo-section"
        variant="elevated"
        :show-header="true"
      >
        <template #header>
          <h3>📊 AppTable 컴포넌트</h3>
        </template>

        <div class="table-demo">
          <p>정렬, 검색, 페이지네이션을 지원하는 데이터 테이블 컴포넌트입니다.</p>

          <AppTable
            :data="tableData"
            :columns="tableColumns"
            :pagination="{
              currentPage: 1,
              pageSize: 3,
              total: tableData.length,
              pageSizes: [3, 5, 10],
              layout: 'prev, pager, next'
            }"
            show-selection
            show-index
            searchable
            show-refresh
            stripe
            class="demo-table"
            @refresh="ElMessage.success('테이블 새로고침!')"
            @selection-change="(selection) => ElMessage.info(`${selection.length}개 선택됨`)"
          />
        </div>
      </AppCard>

      <!-- AppImageViewer 데모 -->
      <AppCard
        class="demo-section"
        variant="elevated"
        :show-header="true"
      >
        <template #header>
          <h3>🖼️ AppImageViewer 컴포넌트</h3>
        </template>

        <div class="image-demo">
          <p>터치 친화적인 이미지 뷰어 컴포넌트입니다.</p>

          <div class="image-viewer-container">
            <AppImageViewer
              :images="demoImages"
              v-model:current-index="currentImageIndex"
              mode="inline"
              :show-thumbnails="false"
              :show-toolbar="false"
              show-navigation
              zoomable
              :rotatable="false"
              :downloadable="false"
              class="demo-image-viewer"
              @change="(_index, image) => ElMessage.info(`이미지 변경: ${image.title}`)"
            />
          </div>
        </div>
      </AppCard>
    </div>

    <!-- 기존 카운터 데모 -->
    <AppCard
      class="demo-section"
      variant="outlined"
      :show-header="true"
    >
      <template #header>
        <h3>🧮 Pinia 스토어 데모</h3>
      </template>

      <div class="counter-demo">
        <p class="counter-description">
          현재 카운터: <strong>{{ counter.count }}</strong> |
          더블 값: <strong>{{ counter.doubleCount }}</strong>
        </p>

        <div class="counter-actions">
          <AppButton variant="success" :icon="Plus" @click="counter.increment">
            증가
          </AppButton>
          <AppButton variant="warning" :icon="Minus" @click="counter.decrement">
            감소
          </AppButton>
          <AppButton variant="secondary" :icon="Refresh" @click="counter.reset">
            리셋
          </AppButton>
          <AppButton variant="primary" @click="handleCounterDemo">
            메시지 보기
          </AppButton>
        </div>
      </div>
    </AppCard>

    <!-- 네비게이션 -->
    <div class="navigation">
      <AppButton variant="ghost" :icon="Document" @click="router.push('/about')">
        About 페이지로 이동
      </AppButton>
    </div>
  </div>
</template>

<style scoped>
/* 페이지 기본 스타일 */
.home {
  width: 100%;
  padding: var(--app-spacing-md);
  text-align: center;
  max-width: 100%;
  margin: 0 auto;
}

.home h1 {
  font-size: clamp(1.5rem, 4vw, 2rem);
  color: var(--app-text-color);
  margin-bottom: var(--app-spacing-sm);
  font-weight: 700;
}

.description {
  font-size: clamp(0.875rem, 3vw, 1rem);
  color: var(--app-text-color-secondary);
  margin-bottom: var(--app-spacing-lg);
  line-height: 1.6;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

/* 데모 섹션 그리드 */
.demo-sections {
  display: grid;
  gap: var(--app-spacing-lg);
  margin-bottom: var(--app-spacing-xl);
}

.demo-section {
  width: 100%;
  text-align: left;
}

/* 카드 데모 스타일 */
.card-demo {
  padding: var(--app-spacing-sm);
}

.card-demo p {
  margin: 0 0 var(--app-spacing-md) 0;
  color: var(--app-text-color-secondary);
  line-height: 1.5;
}

.card-examples {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: var(--app-spacing-md);
  margin-top: var(--app-spacing-md);
}

.card-examples .app-card {
  text-align: center;
}

.card-examples .app-card p {
  margin: 0;
  font-size: 0.875rem;
  color: var(--app-text-color-secondary);
}

/* 버튼 데모 스타일 */
.button-demo {
  padding: var(--app-spacing-sm);
}

.button-demo p {
  margin: 0 0 var(--app-spacing-md) 0;
  color: var(--app-text-color-secondary);
  line-height: 1.5;
}

.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: var(--app-spacing-sm);
  justify-content: flex-start;
  align-items: center;
  margin-top: var(--app-spacing-md);
}

/* 입력 필드 데모 스타일 */
.input-demo {
  padding: var(--app-spacing-sm);
}

.input-demo p {
  margin: 0 0 var(--app-spacing-md) 0;
  color: var(--app-text-color-secondary);
  line-height: 1.5;
}

.input-group {
  display: grid;
  gap: var(--app-spacing-md);
  margin-top: var(--app-spacing-md);
  max-width: 400px;
}

/* 로딩 데모 스타일 */
.loading-demo {
  padding: var(--app-spacing-sm);
}

.loading-demo p {
  margin: 0 0 var(--app-spacing-md) 0;
  color: var(--app-text-color-secondary);
  line-height: 1.5;
}

.loading-controls {
  display: flex;
  gap: var(--app-spacing-sm);
  margin-bottom: var(--app-spacing-md);
  flex-wrap: wrap;
  justify-content: flex-start;
}

.loading-examples {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: var(--app-spacing-md);
  padding: var(--app-spacing-md);
  background: var(--app-border-color-extra-light);
  border-radius: var(--app-border-radius-md);
}

.loading-item {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 80px;
  padding: var(--app-spacing-sm);
  background: var(--app-bg-color);
  border-radius: var(--app-border-radius);
  border: 1px solid var(--app-border-color);
}

/* 테이블 데모 스타일 */
.table-demo {
  padding: var(--app-spacing-sm);
}

.table-demo p {
  margin: 0 0 var(--app-spacing-md) 0;
  color: var(--app-text-color-secondary);
  line-height: 1.5;
}

.demo-table {
  margin-top: var(--app-spacing-md);
  border-radius: var(--app-border-radius);
  overflow: hidden;
}

/* 이미지 뷰어 데모 스타일 */
.image-demo {
  padding: var(--app-spacing-sm);
}

.image-demo p {
  margin: 0 0 var(--app-spacing-md) 0;
  color: var(--app-text-color-secondary);
  line-height: 1.5;
}

.image-viewer-container {
  margin-top: var(--app-spacing-md);
}

.demo-image-viewer {
  min-height: 250px;
  max-height: 400px;
  height: 40vh;
  border-radius: var(--app-border-radius);
  overflow: hidden;
}

/* 카운터 데모 스타일 */
.counter-demo {
  padding: var(--app-spacing-sm);
}

.counter-description {
  margin: 0 0 var(--app-spacing-md) 0;
  font-size: 1rem;
  color: var(--app-text-color);
  line-height: 1.5;
}

.counter-description strong {
  color: var(--app-primary-color);
  font-weight: 600;
}

.counter-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--app-spacing-sm);
  justify-content: center;
  margin-top: var(--app-spacing-md);
}

/* 네비게이션 */
.navigation {
  margin-top: var(--app-spacing-xl);
  padding-top: var(--app-spacing-lg);
  border-top: 1px solid var(--app-border-color);
}

/* 반응형 최적화 */
@media (max-width: 768px) {
  .demo-table {
    /* 태블릿에서 테이블 여백 조정 */
    border-radius: var(--app-border-radius-sm);
  }
}

@media (max-width: 480px) {
  .home {
    padding: var(--app-spacing-sm);
  }

  .card-examples {
    grid-template-columns: 1fr;
  }

  .loading-examples {
    grid-template-columns: 1fr;
    gap: var(--app-spacing-sm);
  }

  .button-group {
    justify-content: center;
  }

  .counter-actions {
    justify-content: center;
  }

  .loading-controls {
    justify-content: center;
  }

  .demo-table {
    /* 모바일에서 테이블 스타일 조정 */
    margin-top: var(--app-spacing-sm);
    border-radius: var(--app-border-radius-xs);
  }

  .table-demo {
    padding: var(--app-spacing-xs);
  }

  .demo-image-viewer {
    /* 모바일에서 높이 최적화 */
    min-height: 200px;
    max-height: 300px;
    height: 35vh;
  }

  .image-demo {
    padding: var(--app-spacing-xs);
  }
}

@media (min-width: 768px) {
  .home {
    padding: var(--app-spacing-lg);
  }

  .input-group {
    max-width: 500px;
  }
}

/* 다크 모드 최적화 */
.dark-mode .loading-examples {
  background: rgba(var(--app-surface-color-rgb), 0.3);
}

.dark-mode .loading-item {
  background: var(--app-surface-color);
  border-color: var(--app-border-color);
}

/* 접근성 개선 */
@media (prefers-reduced-motion: reduce) {
  .loading-examples {
    transition: none;
  }
}

/* 포커스 스타일 개선 */
.button-group .app-button:focus-visible,
.counter-actions .app-button:focus-visible,
.loading-controls .app-button:focus-visible {
  outline: 2px solid var(--app-primary-color);
  outline-offset: 2px;
}
</style>

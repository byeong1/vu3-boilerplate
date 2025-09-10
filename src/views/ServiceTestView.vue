<!-- Service Test View - 전역 서비스 시스템 테스트용 뷰 컴포넌트 -->
<template>
  <div class="service-test-container">
    <div class="test-header">
      <h1>🧪 전역 서비스 테스트</h1>
      <p>Global Services System Test Page</p>
    </div>

    <!-- 서비스 상태 체크 -->
    <div class="service-status-card">
      <h2>📊 서비스 상태</h2>
      <div class="status-grid">
        <div class="status-item" :class="{ active: serviceStatus.hasLogger }">
          <span class="icon">📝</span>
          <span>Logger Service</span>
          <span class="status">{{ serviceStatus.hasLogger ? '활성' : '비활성' }}</span>
        </div>
        <div class="status-item" :class="{ active: serviceStatus.hasHttp }">
          <span class="icon">🌐</span>
          <span>HTTP Service</span>
          <span class="status">{{ serviceStatus.hasHttp ? '활성' : '비활성' }}</span>
        </div>
        <div class="status-item" :class="{ active: serviceStatus.hasException }">
          <span class="icon">🚨</span>
          <span>Exception Service</span>
          <span class="status">{{ serviceStatus.hasException ? '활성' : '비활성' }}</span>
        </div>
      </div>
    </div>

    <!-- Logger 서비스 테스트 -->
    <div class="test-card">
      <h2>📝 Logger Service 테스트</h2>
      <div class="test-actions">
        <button @click="testLoggerDebug" class="test-btn debug">Debug Log</button>
        <button @click="testLoggerInfo" class="test-btn info">Info Log</button>
        <button @click="testLoggerWarn" class="test-btn warn">Warn Log</button>
        <button @click="testLoggerError" class="test-btn error">Error Log</button>
        <button @click="showLogHistory" class="test-btn">로그 히스토리</button>
      </div>

      <div v-if="logHistory.length > 0" class="log-history">
        <h3>📋 최근 로그 기록</h3>
        <div class="log-entries">
          <div
            v-for="(entry, index) in logHistory"
            :key="index"
            class="log-entry"
            :class="entry.level.toLowerCase()"
          >
            <span class="timestamp">{{ formatTimestamp(entry.timestamp) }}</span>
            <span class="level">[{{ entry.level }}]</span>
            <span class="message">{{ entry.message }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- HTTP 서비스 테스트 -->
    <div class="test-card">
      <h2>🌐 HTTP Service 테스트</h2>
      <div class="test-actions">
        <button @click="testHttpGet" class="test-btn" :disabled="isLoading">
          {{ isLoading ? '로딩중...' : 'GET 요청 테스트' }}
        </button>
        <button @click="testHttpPost" class="test-btn" :disabled="isLoading">
          POST 요청 테스트
        </button>
        <button @click="testAuthToken" class="test-btn">인증 토큰 테스트</button>
      </div>

      <div v-if="httpTestResult" class="test-result">
        <h3>📊 HTTP 응답 결과</h3>
        <pre>{{ httpTestResult }}</pre>
      </div>
    </div>

    <!-- Exception 서비스 테스트 -->
    <div class="test-card">
      <h2>🚨 Exception Service 테스트</h2>
      <div class="test-actions">
        <button @click="triggerVueError" class="test-btn error">Vue 에러 발생</button>
        <button @click="triggerPromiseError" class="test-btn error">Promise 에러</button>
        <button @click="triggerJsError" class="test-btn error">JS 런타임 에러</button>
        <button @click="testCustomException" class="test-btn warn">커스텀 예외</button>
      </div>

      <div class="error-warning">
        ⚠️ 위 버튼들은 의도적으로 에러를 발생시켜 예외 처리 시스템을 테스트합니다.
      </div>
    </div>

    <!-- API Request Helper 테스트 -->
    <div class="test-card">
      <h2>🔧 API Request Helper 테스트</h2>
      <div class="test-actions">
        <button @click="testApiHelper" class="test-btn" :disabled="isApiLoading">
          {{ isApiLoading ? '로딩중...' : 'API Helper GET' }}
        </button>
      </div>

      <div v-if="apiHelperResult" class="test-result">
        <h3>📊 API Helper 결과</h3>
        <pre>{{ apiHelperResult }}</pre>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  useApiRequest,
  useException,
  useHttp,
  useLogger,
  useServiceAvailability
} from '#/composables/useGlobalServices'
import { onMounted, ref } from 'vue'

// 서비스 상태
const serviceStatus = ref({
  hasLogger: false,
  hasHttp: false,
  hasException: false,
  hasAllServices: false
})

// 로그 관련 상태
const logHistory = ref<any[]>([])

// HTTP 관련 상태
const isLoading = ref(false)
const httpTestResult = ref('')

// API Helper 관련 상태
const isApiLoading = ref(false)
const apiHelperResult = ref('')

// 서비스 인스턴스들
let logger: any
let http: any
let exception: any
let api: any

onMounted(() => {
  // 서비스 가용성 체크
  const availability = useServiceAvailability()
  serviceStatus.value = {
    hasLogger: availability.hasLogger,
    hasHttp: availability.hasHttp,
    hasException: availability.hasException,
    hasAllServices: availability.hasAllServices
  }

  // 서비스 인스턴스 초기화
  if (serviceStatus.value.hasAllServices) {
    logger = useLogger()
    http = useHttp()
    exception = useException()
    api = useApiRequest()

    logger.info('🧪 서비스 테스트 페이지가 로드되었습니다.')
  }
})

// Logger 테스트 함수들
const testLoggerDebug = () => {
  logger?.debug('🐛 Debug 레벨 테스트 메시지', { testData: 'debug-test' })
  showLogHistory()
}

const testLoggerInfo = () => {
  logger?.info('ℹ️ Info 레벨 테스트 메시지', { timestamp: new Date().toISOString() })
  showLogHistory()
}

const testLoggerWarn = () => {
  logger?.warn('⚠️ Warning 레벨 테스트 메시지', { warningCode: 'TEST_WARN' })
  showLogHistory()
}

const testLoggerError = () => {
  logger?.error('❌ Error 레벨 테스트 메시지', new Error('테스트용 에러 객체'))
  showLogHistory()
}

const showLogHistory = () => {
  if (logger) {
    logHistory.value = logger.getHistory().slice(-10) // 최근 10개만 표시
  }
}

// HTTP 테스트 함수들
const testHttpGet = async () => {
  isLoading.value = true
  try {
    logger?.info('HTTP GET 테스트 시작')

    // JSONPlaceholder API 사용 (CORS 문제 없는 공개 API)
    const data = await http.get('https://jsonplaceholder.typicode.com/posts/1')

    httpTestResult.value = JSON.stringify(data, null, 2)
    logger?.info('HTTP GET 테스트 성공')
  } catch (error) {
    httpTestResult.value = `에러 발생: ${error}`
    logger?.error('HTTP GET 테스트 실패', error instanceof Error ? error : undefined)
  } finally {
    isLoading.value = false
  }
}

const testHttpPost = async () => {
  isLoading.value = true
  try {
    logger?.info('HTTP POST 테스트 시작')

    const testData = {
      title: 'Vue3 Global Services Test',
      body: 'Testing HTTP service with POST request',
      userId: 1
    }

    const data = await http.post('https://jsonplaceholder.typicode.com/posts', testData)

    httpTestResult.value = JSON.stringify(data, null, 2)
    logger?.info('HTTP POST 테스트 성공')
  } catch (error) {
    httpTestResult.value = `에러 발생: ${error}`
    logger?.error('HTTP POST 테스트 실패', error instanceof Error ? error : undefined)
  } finally {
    isLoading.value = false
  }
}

const testAuthToken = () => {
  const testToken = 'test-jwt-token-12345'
  http.setAuthToken(testToken)
  logger?.info('인증 토큰 설정 완료', { token: testToken })

  const currentToken = http.getAuthToken()
  httpTestResult.value = `설정된 토큰: ${currentToken}`
}

// Exception 테스트 함수들
const triggerVueError = () => {
  logger?.info('Vue 에러 테스트 트리거')
  // 의도적으로 Vue 에러 발생
  throw new Error('테스트용 Vue 컴포넌트 에러')
}

const triggerPromiseError = () => {
  logger?.info('Promise 에러 테스트 트리거')
  // 의도적으로 unhandled Promise rejection 발생
  Promise.reject(new Error('테스트용 Promise rejection 에러'))
}

const triggerJsError = () => {
  logger?.info('JavaScript 런타임 에러 테스트 트리거')
  // 의도적으로 JavaScript 에러 발생
  setTimeout(() => {
    throw new Error('테스트용 JavaScript 런타임 에러')
  }, 100)
}

const testCustomException = () => {
  logger?.info('커스텀 예외 테스트')
  exception.reportError({
    message: '테스트용 커스텀 예외',
    timestamp: Date.now(),
    component: 'ServiceTestView',
    userAgent: navigator.userAgent,
    url: window.location.href
  })
}

// API Helper 테스트
const testApiHelper = async () => {
  isApiLoading.value = true
  try {
    logger?.info('API Helper 테스트 시작')

    const result = await api.get('https://jsonplaceholder.typicode.com/users/1')

    apiHelperResult.value = JSON.stringify(result, null, 2)
    logger?.info('API Helper 테스트 성공')
  } catch (error) {
    apiHelperResult.value = `에러 발생: ${error}`
    logger?.error('API Helper 테스트 실패', error instanceof Error ? error : undefined)
  } finally {
    isApiLoading.value = false
  }
}

// 유틸리티 함수
const formatTimestamp = (timestamp: number) => {
  return new Date(timestamp).toLocaleTimeString('ko-KR')
}
</script>

<style scoped>
.service-test-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.test-header {
  text-align: center;
  margin-bottom: 3rem;
}

.test-header h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  color: var(--text-color-primary);
}

.test-header p {
  font-size: 1.1rem;
  color: var(--text-color-secondary);
}

/* 서비스 상태 카드 */
.service-status-card {
  background: var(--surface-color);
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.status-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.status-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: var(--background-color);
  border-radius: 8px;
  border: 2px solid var(--border-color);
}

.status-item.active {
  border-color: var(--success-color);
  background: var(--success-color-light);
}

.status-item .icon {
  font-size: 1.5rem;
}

.status-item .status {
  margin-left: auto;
  font-weight: 600;
  color: var(--success-color);
}

/* 테스트 카드 */
.test-card {
  background: var(--surface-color);
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.test-card h2 {
  margin-bottom: 1.5rem;
  color: var(--text-color-primary);
  border-bottom: 2px solid var(--border-color);
  padding-bottom: 0.5rem;
}

.test-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.test-btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  background: var(--primary-color);
  color: white;
}

.test-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.test-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.test-btn.debug { background: #6c757d; }
.test-btn.info { background: #17a2b8; }
.test-btn.warn { background: #ffc107; color: #212529; }
.test-btn.error { background: #dc3545; }

/* 로그 히스토리 */
.log-history {
  background: var(--background-color);
  border-radius: 8px;
  padding: 1rem;
  border: 1px solid var(--border-color);
}

.log-entries {
  max-height: 300px;
  overflow-y: auto;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 0.9rem;
}

.log-entry {
  display: flex;
  gap: 1rem;
  padding: 0.5rem;
  border-bottom: 1px solid var(--border-color);
}

.log-entry:last-child {
  border-bottom: none;
}

.log-entry.debug .level { color: #6c757d; }
.log-entry.info .level { color: #17a2b8; }
.log-entry.warn .level { color: #ffc107; }
.log-entry.error .level { color: #dc3545; }

.timestamp {
  color: var(--text-color-secondary);
  font-size: 0.8rem;
  min-width: 80px;
}

.level {
  font-weight: 600;
  min-width: 60px;
}

.message {
  flex: 1;
}

/* 테스트 결과 */
.test-result {
  background: var(--background-color);
  border-radius: 8px;
  padding: 1rem;
  border: 1px solid var(--border-color);
}

.test-result pre {
  margin: 0;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 0.9rem;
  white-space: pre-wrap;
  word-wrap: break-word;
  max-height: 400px;
  overflow-y: auto;
}

/* 에러 경고 */
.error-warning {
  background: #fff3cd;
  border: 1px solid #ffeaa7;
  color: #856404;
  padding: 1rem;
  border-radius: 8px;
  font-weight: 500;
}

/* 반응형 */
@media (max-width: 768px) {
  .service-test-container {
    padding: 1rem;
  }

  .test-header h1 {
    font-size: 2rem;
  }

  .status-grid {
    grid-template-columns: 1fr;
  }

  .test-actions {
    flex-direction: column;
  }

  .test-btn {
    width: 100%;
  }
}
</style>

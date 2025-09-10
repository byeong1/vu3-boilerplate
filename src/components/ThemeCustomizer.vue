<script setup lang="ts">
import { ref, computed } from 'vue'
import { useThemeStore, THEME_PRESETS, type ThemeConfig } from '#/stores/theme'
import { useTheme } from '#/composables/useTheme'
import { ElButton, ElIcon, ElInput } from 'element-plus'
import { 
  Setting, 
  Close, 
  Sunny, 
  Moon, 
  Monitor, 
  Delete, 
  Check 
} from '@element-plus/icons-vue'

/* Element Plus 스타일 - 사용하는 컴포넌트만 */
import 'element-plus/es/components/button/style/css'
import 'element-plus/es/components/icon/style/css'
import 'element-plus/es/components/input/style/css'

const themeStore = useThemeStore()
const { generatePreviewStyle } = useTheme()

/* 상태 */
const isVisible = ref(false)
const activeTab = ref<'presets' | 'custom'>('presets')
const customThemeName = ref('')

/* 커스텀 테마 색상 */
const customColors = ref({
  primaryColor: '#409EFF',
  accentColor: '#79bbff',
  backgroundColor: '#ffffff',
  surfaceColor: '#f5f7fa',
  textColor: '#303133',
  borderColor: '#dcdfe6'
})

/* 현재 모드 */
const currentMode = ref<'light' | 'dark'>('light')

/* 계산된 속성 */
const lightPresets = computed(() => 
  Object.entries(THEME_PRESETS)
    .filter(([_, theme]) => theme.mode === 'light')
)

const darkPresets = computed(() => 
  Object.entries(THEME_PRESETS)
    .filter(([_, theme]) => theme.mode === 'dark')
)

const customThemePreview = computed((): ThemeConfig => ({
  mode: currentMode.value,
  ...customColors.value
}))

const canSaveCustomTheme = computed(() => 
  customThemeName.value.trim().length > 0
)

/* 메서드 */
const toggleVisible = () => {
  isVisible.value = !isVisible.value
}

const selectPreset = (themeKey: string) => {
  themeStore.setTheme(themeKey)
}

const toggleMode = () => {
  themeStore.toggleMode()
}

const useSystemTheme = () => {
  themeStore.useSystemTheme()
}

const updateCustomColor = (colorKey: keyof typeof customColors.value, color: string) => {
  customColors.value[colorKey] = color
  
  /* 관련 색상 자동 생성 */
  if (colorKey === 'primaryColor') {
    customColors.value.accentColor = lightenColor(color, 0.3)
  }
}

const lightenColor = (hex: string, amount: number): string => {
  const num = parseInt(hex.replace('#', ''), 16)
  const r = Math.min(255, Math.floor((num >> 16) + (255 - (num >> 16)) * amount))
  const g = Math.min(255, Math.floor(((num >> 8) & 0x00FF) + (255 - ((num >> 8) & 0x00FF)) * amount))
  const b = Math.min(255, Math.floor((num & 0x0000FF) + (255 - (num & 0x0000FF)) * amount))
  return `#${(r << 16 | g << 8 | b).toString(16).padStart(6, '0')}`
}

const applyCustomTheme = () => {
  const tempTheme: ThemeConfig = {
    mode: currentMode.value,
    ...customColors.value
  }
  
  /* 임시로 적용해서 미리보기 */
  themeStore.currentTheme = tempTheme
  themeStore.applyTheme(tempTheme)
}

const saveCustomTheme = () => {
  if (!canSaveCustomTheme.value) return
  
  const customTheme: ThemeConfig = {
    mode: currentMode.value,
    ...customColors.value
  }
  
  const themeKey = themeStore.addCustomTheme(customThemeName.value, customTheme)
  themeStore.setTheme(themeKey)
  
  /* 폼 초기화 */
  customThemeName.value = ''
}

const resetCustomColors = () => {
  const baseTheme = currentMode.value === 'dark' ? THEME_PRESETS['dark-blue'] : THEME_PRESETS['light-blue']
  customColors.value = {
    primaryColor: baseTheme.primaryColor,
    accentColor: baseTheme.accentColor,
    backgroundColor: baseTheme.backgroundColor,
    surfaceColor: baseTheme.surfaceColor,
    textColor: baseTheme.textColor,
    borderColor: baseTheme.borderColor
  }
}

const removeCustomTheme = (themeKey: string) => {
  themeStore.removeCustomTheme(themeKey)
}

/* 현재 모드에 따라 커스텀 색상 초기화 */
const switchCustomMode = (mode: 'light' | 'dark') => {
  currentMode.value = mode
  resetCustomColors()
}

/* 초기화 */
resetCustomColors()
</script>

<template>
  <!-- 테마 커스터마이저 토글 버튼 -->
  <ElButton 
    type="primary" 
    @click="toggleVisible"
    style="position: fixed; top: 20px; right: 20px; z-index: 1001;"
  >
    <ElIcon><Setting /></ElIcon>
    테마
  </ElButton>

  <!-- 테마 커스터마이저 패널 -->
  <div 
    v-show="isVisible" 
    class="theme-customizer-overlay"
    @click.self="isVisible = false"
  >
    <div class="theme-customizer-panel">
      <div class="theme-customizer-header">
        <h3>테마 설정</h3>
        <el-button 
          type="text" 
          @click="isVisible = false"
          style="padding: 0; font-size: 18px;"
        >
          <el-icon><Close /></el-icon>
        </el-button>
      </div>

      <div class="theme-customizer-content">
        <!-- 모드 전환 -->
        <div class="theme-section">
          <h4>모드 선택</h4>
          <div class="theme-mode-controls">
            <el-button 
              :type="themeStore.currentTheme.mode === 'light' ? 'primary' : 'default'"
              @click="toggleMode"
            >
              <el-icon><Sunny /></el-icon>
              라이트
            </el-button>
            <el-button 
              :type="themeStore.currentTheme.mode === 'dark' ? 'primary' : 'default'"
              @click="toggleMode"
            >
              <el-icon><Moon /></el-icon>
              다크
            </el-button>
            <el-button @click="useSystemTheme">
              <el-icon><Monitor /></el-icon>
              시스템
            </el-button>
          </div>
        </div>

        <!-- 탭 메뉴 -->
        <div class="theme-tabs">
          <el-button 
            :type="activeTab === 'presets' ? 'primary' : 'text'"
            @click="activeTab = 'presets'"
          >
            프리셋 테마
          </el-button>
          <el-button 
            :type="activeTab === 'custom' ? 'primary' : 'text'"
            @click="activeTab = 'custom'"
          >
            커스텀 테마
          </el-button>
        </div>

        <!-- 프리셋 테마 탭 -->
        <div v-show="activeTab === 'presets'" class="theme-tab-content">
          <!-- 라이트 테마들 -->
          <div class="theme-section">
            <h4>라이트 테마</h4>
            <div class="theme-grid">
              <div 
                v-for="[key, theme] in lightPresets" 
                :key="key"
                class="theme-preview-card"
                :class="{ active: themeStore.currentThemeKey === key }"
                :style="generatePreviewStyle(theme)"
                @click="selectPreset(key)"
              >
                <div class="theme-preview-header">
                  <div class="theme-preview-dot"></div>
                  <div class="theme-preview-dot"></div>
                  <div class="theme-preview-dot"></div>
                </div>
                <div class="theme-preview-body">
                  <div class="theme-preview-line"></div>
                  <div class="theme-preview-line"></div>
                  <div class="theme-preview-line"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- 다크 테마들 -->
          <div class="theme-section">
            <h4>다크 테마</h4>
            <div class="theme-grid">
              <div 
                v-for="[key, theme] in darkPresets" 
                :key="key"
                class="theme-preview-card"
                :class="{ active: themeStore.currentThemeKey === key }"
                :style="generatePreviewStyle(theme)"
                @click="selectPreset(key)"
              >
                <div class="theme-preview-header">
                  <div class="theme-preview-dot"></div>
                  <div class="theme-preview-dot"></div>
                  <div class="theme-preview-dot"></div>
                </div>
                <div class="theme-preview-body">
                  <div class="theme-preview-line"></div>
                  <div class="theme-preview-line"></div>
                  <div class="theme-preview-line"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- 커스텀 테마들 -->
          <div v-if="Object.keys(themeStore.customThemes).length > 0" class="theme-section">
            <h4>내 테마</h4>
            <div class="theme-grid">
              <div 
                v-for="[key, theme] in Object.entries(themeStore.customThemes)" 
                :key="key"
                class="theme-preview-card custom-theme-card"
                :class="{ active: themeStore.currentThemeKey === key }"
                :style="generatePreviewStyle(theme)"
                @click="selectPreset(key)"
              >
                <div class="theme-preview-header">
                  <div class="theme-preview-dot"></div>
                  <div class="theme-preview-dot"></div>
                  <div class="theme-preview-dot"></div>
                </div>
                <div class="theme-preview-body">
                  <div class="theme-preview-line"></div>
                  <div class="theme-preview-line"></div>
                  <div class="theme-preview-line"></div>
                </div>
                <el-button 
                  type="danger" 
                  size="small"
                  class="remove-theme-btn"
                  @click.stop="removeCustomTheme(key)"
                >
                  <el-icon><Delete /></el-icon>
                </el-button>
              </div>
            </div>
          </div>
        </div>

        <!-- 커스텀 테마 탭 -->
        <div v-show="activeTab === 'custom'" class="theme-tab-content">
          <!-- 모드 선택 -->
          <div class="theme-section">
            <h4>테마 모드</h4>
            <div class="custom-mode-toggle">
              <el-button 
                :type="currentMode === 'light' ? 'primary' : 'default'"
                @click="switchCustomMode('light')"
              >
                라이트
              </el-button>
              <el-button 
                :type="currentMode === 'dark' ? 'primary' : 'default'"
                @click="switchCustomMode('dark')"
              >
                다크
              </el-button>
            </div>
          </div>

          <!-- 색상 설정 -->
          <div class="theme-section">
            <h4>색상 설정</h4>
            <div class="color-settings">
              <div class="color-setting-item">
                <label>주 색상</label>
                <input 
                  type="color" 
                  :value="customColors.primaryColor"
                  @input="updateCustomColor('primaryColor', ($event.target as HTMLInputElement).value)"
                  class="color-picker-input"
                />
              </div>
              <div class="color-setting-item">
                <label>강조 색상</label>
                <input 
                  type="color" 
                  :value="customColors.accentColor"
                  @input="updateCustomColor('accentColor', ($event.target as HTMLInputElement).value)"
                  class="color-picker-input"
                />
              </div>
              <div class="color-setting-item">
                <label>배경 색상</label>
                <input 
                  type="color" 
                  :value="customColors.backgroundColor"
                  @input="updateCustomColor('backgroundColor', ($event.target as HTMLInputElement).value)"
                  class="color-picker-input"
                />
              </div>
              <div class="color-setting-item">
                <label>서피스 색상</label>
                <input 
                  type="color" 
                  :value="customColors.surfaceColor"
                  @input="updateCustomColor('surfaceColor', ($event.target as HTMLInputElement).value)"
                  class="color-picker-input"
                />
              </div>
              <div class="color-setting-item">
                <label>텍스트 색상</label>
                <input 
                  type="color" 
                  :value="customColors.textColor"
                  @input="updateCustomColor('textColor', ($event.target as HTMLInputElement).value)"
                  class="color-picker-input"
                />
              </div>
              <div class="color-setting-item">
                <label>테두리 색상</label>
                <input 
                  type="color" 
                  :value="customColors.borderColor"
                  @input="updateCustomColor('borderColor', ($event.target as HTMLInputElement).value)"
                  class="color-picker-input"
                />
              </div>
            </div>
          </div>

          <!-- 미리보기 -->
          <div class="theme-section">
            <h4>미리보기</h4>
            <div 
              class="theme-preview-card large"
              :style="generatePreviewStyle(customThemePreview)"
            >
              <div class="theme-preview-header">
                <div class="theme-preview-dot"></div>
                <div class="theme-preview-dot"></div>
                <div class="theme-preview-dot"></div>
              </div>
              <div class="theme-preview-body">
                <div class="theme-preview-line"></div>
                <div class="theme-preview-line"></div>
                <div class="theme-preview-line"></div>
              </div>
            </div>
            <div class="preview-actions">
              <el-button @click="applyCustomTheme">임시 적용</el-button>
              <el-button @click="resetCustomColors">초기화</el-button>
            </div>
          </div>

          <!-- 저장 -->
          <div class="theme-section">
            <h4>테마 저장</h4>
            <div class="save-theme-form">
              <el-input 
                v-model="customThemeName"
                placeholder="테마 이름을 입력하세요"
                style="margin-bottom: 10px;"
              />
              <el-button 
                type="primary" 
                :disabled="!canSaveCustomTheme"
                @click="saveCustomTheme"
                style="width: 100%;"
              >
                <el-icon><Check /></el-icon>
                테마 저장
              </el-button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 오버레이 */
.theme-customizer-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 패널 */
.theme-customizer-panel {
  background: var(--app-surface-color);
  border-radius: 12px;
  width: 90vw;
  max-width: 500px;
  max-height: 80vh;
  overflow: hidden;
  box-shadow: var(--app-box-shadow-dark);
}

/* 헤더 */
.theme-customizer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid var(--app-border-color);
  background: var(--app-bg-color);
}

.theme-customizer-header h3 {
  margin: 0;
  color: var(--app-text-color);
}

/* 컨텐츠 */
.theme-customizer-content {
  padding: 20px;
  max-height: calc(80vh - 80px);
  overflow-y: auto;
}

/* 섹션 */
.theme-section {
  margin-bottom: 24px;
}

.theme-section h4 {
  margin: 0 0 12px 0;
  color: var(--app-text-color);
  font-size: 14px;
  font-weight: 600;
}

/* 모드 컨트롤 */
.theme-mode-controls {
  display: flex;
  gap: 8px;
}

/* 탭 */
.theme-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  border-bottom: 1px solid var(--app-border-color);
  padding-bottom: 12px;
}

/* 테마 그리드 */
.theme-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 12px;
}

/* 커스텀 테마 카드 */
.custom-theme-card {
  position: relative;
}

.remove-theme-btn {
  position: absolute;
  top: -8px;
  right: -8px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  padding: 0;
  display: none;
}

.custom-theme-card:hover .remove-theme-btn {
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 큰 미리보기 */
.theme-preview-card.large {
  width: 200px;
  height: 120px;
  margin: 0 auto;
}

.preview-actions {
  display: flex;
  gap: 8px;
  justify-content: center;
  margin-top: 12px;
}

/* 커스텀 모드 토글 */
.custom-mode-toggle {
  display: flex;
  gap: 8px;
}

/* 색상 설정 */
.color-settings {
  display: grid;
  gap: 12px;
}

.color-setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.color-setting-item label {
  font-size: 14px;
  color: var(--app-text-color);
}

.color-picker-input {
  width: 40px;
  height: 32px;
  border: 2px solid var(--app-border-color);
  border-radius: 6px;
  cursor: pointer;
  background: none;
}

.color-picker-input::-webkit-color-swatch-wrapper {
  padding: 0;
}

.color-picker-input::-webkit-color-swatch {
  border: none;
  border-radius: 4px;
}

/* 저장 폼 */
.save-theme-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
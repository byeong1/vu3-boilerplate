<script setup lang="ts">
import { ref, computed } from 'vue'
import { useThemeStore } from '#/stores/theme'
import ThemeCustomizer from '#/components/ThemeCustomizer.vue'
import { 
  ElCard, 
  ElIcon, 
  ElSwitch 
} from 'element-plus'
import { 
  Moon, 
  Sunny, 
  Bell, 
  Lock, 
  User, 
  Message,
  ArrowRight,
  Setting,
  QuestionFilled,
  Monitor
} from '@element-plus/icons-vue'

/* Element Plus 스타일 - 사용하는 컴포넌트만 */
import 'element-plus/es/components/card/style/css'
import 'element-plus/es/components/icon/style/css'
import 'element-plus/es/components/switch/style/css'

const themeStore = useThemeStore()

/* 설정 상태 */
const notifications = ref(true)
const autoTheme = ref(false)
const vibration = ref(true)
const showThemeCustomizer = ref(false)

/* 다크모드 상태를 themeStore와 동기화 */
const darkMode = computed({
  get: () => themeStore.currentTheme.mode === 'dark',
  set: (value: boolean) => {
    if (value !== (themeStore.currentTheme.mode === 'dark')) {
      themeStore.toggleMode()
    }
  }
})

/* 설정 메뉴 그룹 */
const settingsGroups = [
  {
    title: '계정',
    items: [
      {
        icon: User,
        title: '프로필 관리',
        description: '프로필 정보 수정',
        action: 'profile'
      },
      {
        icon: Lock,
        title: '개인정보 보호',
        description: '계정 보안 및 개인정보',
        action: 'privacy'
      },
      {
        icon: Setting,
        title: '비밀번호 변경',
        description: '계정 보안 강화',
        action: 'password'
      }
    ]
  },
  {
    title: '알림',
    items: [
      {
        icon: Bell,
        title: '푸시 알림',
        description: '앱 알림 설정',
        action: 'notifications'
      },
      {
        icon: Message,
        title: '메시지 알림',
        description: '메시지 알림 설정',
        action: 'messages'
      }
    ]
  },
  {
    title: '지원',
    items: [
      {
        icon: QuestionFilled,
        title: '도움말',
        description: '자주 묻는 질문',
        action: 'help'
      }
    ]
  }
]

/* 메서드 */
const handleDarkModeToggle = (value: string | number | boolean) => {
  darkMode.value = Boolean(value)
}

const handleAutoThemeToggle = (value: string | number | boolean) => {
  const boolValue = Boolean(value)
  autoTheme.value = boolValue
  if (boolValue) {
    themeStore.useSystemTheme()
  }
}

const handleSettingAction = (action: string) => {
  switch (action) {
    case 'profile':
      console.log('프로필 관리')
      break
    case 'privacy':
      console.log('개인정보 보호')
      break
    case 'password':
      console.log('비밀번호 변경')
      break
    case 'notifications':
      console.log('푸시 알림 설정')
      break
    case 'messages':
      console.log('메시지 알림 설정')
      break
    case 'help':
      console.log('도움말')
      break
    default:
      console.log('알 수 없는 액션:', action)
  }
}

const openThemeCustomizer = () => {
  showThemeCustomizer.value = true
}
</script>

<template>
  <div class="settings-view">
    <!-- 테마 설정 섹션 -->
    <ElCard class="settings-card" shadow="never">
      <template #header>
        <div class="card-header">
          <ElIcon><Setting /></ElIcon>
          <span>테마 설정</span>
        </div>
      </template>
      
      <div class="theme-settings">
        <!-- 다크 모드 토글 -->
        <div class="setting-item">
          <div class="setting-info">
            <div class="setting-icon">
              <ElIcon>
                <Moon v-if="darkMode" />
                <Sunny v-else />
              </ElIcon>
            </div>
            <div class="setting-content">
              <div class="setting-title">다크 모드</div>
              <div class="setting-desc">어두운 테마 사용</div>
            </div>
          </div>
          <ElSwitch
            v-model="darkMode"
            @change="handleDarkModeToggle"
            size="default"
          />
        </div>
        
        <!-- 시스템 테마 자동 적용 -->
        <div class="setting-item">
          <div class="setting-info">
            <div class="setting-icon">
              <ElIcon><Monitor /></ElIcon>
            </div>
            <div class="setting-content">
              <div class="setting-title">시스템 테마 사용</div>
              <div class="setting-desc">시스템 설정에 따라 자동 변경</div>
            </div>
          </div>
          <ElSwitch
            v-model="autoTheme"
            @change="handleAutoThemeToggle"
            size="default"
          />
        </div>
        
        <!-- 테마 커스터마이저 -->
        <div class="setting-item clickable" @click="openThemeCustomizer">
          <div class="setting-info">
            <div class="setting-icon">
              <ElIcon><Setting /></ElIcon>
            </div>
            <div class="setting-content">
              <div class="setting-title">테마 커스터마이즈</div>
              <div class="setting-desc">색상 및 스타일 변경</div>
            </div>
          </div>
          <div class="setting-arrow">
            <ElIcon><ArrowRight /></ElIcon>
          </div>
        </div>
      </div>
    </ElCard>
    
    <!-- 일반 설정 섹션들 -->
    <ElCard
      v-for="group in settingsGroups"
      :key="group.title"
      class="settings-card"
      shadow="never"
    >
      <template #header>
        <div class="card-header">
          <span>{{ group.title }}</span>
        </div>
      </template>
      
      <div class="settings-group">
        <div
          v-for="item in group.items"
          :key="item.action"
          class="setting-item clickable"
          @click="handleSettingAction(item.action)"
        >
          <div class="setting-info">
            <div class="setting-icon">
              <ElIcon>
                <component :is="item.icon" />
              </ElIcon>
            </div>
            <div class="setting-content">
              <div class="setting-title">{{ item.title }}</div>
              <div class="setting-desc">{{ item.description }}</div>
            </div>
          </div>
          <div class="setting-arrow">
            <ElIcon><ArrowRight /></ElIcon>
          </div>
        </div>
      </div>
    </ElCard>
    
    <!-- 추가 설정 -->
    <ElCard class="settings-card" shadow="never">
      <template #header>
        <div class="card-header">
          <span>기타</span>
        </div>
      </template>
      
      <div class="other-settings">
        <!-- 진동 피드백 -->
        <div class="setting-item">
          <div class="setting-info">
            <div class="setting-icon">
              <ElIcon><Bell /></ElIcon>
            </div>
            <div class="setting-content">
              <div class="setting-title">진동 피드백</div>
              <div class="setting-desc">터치 시 진동 효과</div>
            </div>
          </div>
          <ElSwitch
            v-model="vibration"
            size="default"
          />
        </div>
        
        <!-- 알림 설정 -->
        <div class="setting-item">
          <div class="setting-info">
            <div class="setting-icon">
              <ElIcon><Bell /></ElIcon>
            </div>
            <div class="setting-content">
              <div class="setting-title">알림 허용</div>
              <div class="setting-desc">앱 알림 수신</div>
            </div>
          </div>
          <ElSwitch
            v-model="notifications"
            size="default"
          />
        </div>
      </div>
    </ElCard>
    
    <!-- 테마 커스터마이저 컴포넌트 -->
    <ThemeCustomizer v-if="showThemeCustomizer" />
  </div>
</template>

<style scoped>
.settings-view {
  padding: 16px;
  max-width: 100%;
}

/* 설정 카드 */
.settings-card {
  margin-bottom: 16px;
  border-radius: 16px;
  background: var(--app-surface-color);
  border: 1px solid var(--app-border-color);
}

.settings-card:last-child {
  margin-bottom: 0;
}

.settings-card :deep(.el-card__header) {
  padding: 20px;
  border-bottom: 1px solid var(--app-border-color);
}

.settings-card :deep(.el-card__body) {
  padding: 0;
}

/* 카드 헤더 */
.card-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  color: var(--app-text-color);
}

/* 설정 그룹 */
.theme-settings,
.settings-group,
.other-settings {
  padding: 0;
}

/* 설정 아이템 */
.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid var(--app-border-color);
  transition: background-color 0.2s ease;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-item.clickable {
  cursor: pointer;
}

.setting-item.clickable:hover {
  background-color: var(--app-hover-color, rgba(0, 0, 0, 0.03));
}

.setting-item.clickable:active {
  background-color: var(--app-active-color, rgba(0, 0, 0, 0.05));
  transform: scale(0.98);
}

.dark-mode .setting-item.clickable:hover {
  background-color: rgba(255, 255, 255, 0.05);
}

.dark-mode .setting-item.clickable:active {
  background-color: rgba(255, 255, 255, 0.1);
}

/* 설정 정보 */
.setting-info {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
}

.setting-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background-color: var(--app-primary-bg, rgba(64, 158, 255, 0.1));
  color: var(--el-color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16px;
  flex-shrink: 0;
}

.setting-icon .el-icon {
  font-size: 18px;
}

.setting-content {
  flex: 1;
  min-width: 0;
}

.setting-title {
  font-size: 16px;
  font-weight: 500;
  color: var(--app-text-color);
  margin-bottom: 2px;
}

.setting-desc {
  font-size: 13px;
  color: var(--app-text-secondary, #909399);
  line-height: 1.4;
}

/* 설정 화살표 */
.setting-arrow {
  color: var(--app-text-tertiary, #c0c4cc);
  margin-left: 12px;
  flex-shrink: 0;
}

/* 스위치 스타일링 */
.setting-item :deep(.el-switch) {
  margin-left: 16px;
  flex-shrink: 0;
}

/* 모바일 최적화 */
@media (max-width: 375px) {
  .settings-view {
    padding: 12px;
  }
  
  .settings-card :deep(.el-card__header) {
    padding: 16px;
  }
  
  .setting-item {
    padding: 14px 16px;
  }
  
  .setting-icon {
    margin-right: 14px;
  }
}

/* 터치 타겟 최적화 */
@media (pointer: coarse) {
  .setting-item {
    min-height: 64px;
  }
}

/* 애니메이션 효과 */
.setting-item {
  transition: all 0.2s ease;
}

.setting-item.clickable:active {
  transition: all 0.1s ease;
}
</style>
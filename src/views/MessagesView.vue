<script setup lang="ts">
import { ref } from 'vue'
import { ElCard, ElButton, ElIcon, ElBadge, ElAvatar, ElEmpty } from 'element-plus'
import { Message, Search, Edit, User } from '@element-plus/icons-vue'

/* Element Plus 스타일 - 사용하는 컴포넌트만 */
import 'element-plus/es/components/card/style/css'
import 'element-plus/es/components/button/style/css'
import 'element-plus/es/components/icon/style/css'
import 'element-plus/es/components/badge/style/css'
import 'element-plus/es/components/avatar/style/css'
import 'element-plus/es/components/empty/style/css'

/* 메시지 데이터 (실제로는 API에서 가져옴) */
const messages = ref([
  {
    id: 1,
    sender: '김개발',
    lastMessage: '안녕하세요! Vue 3 프로젝트 어떻게 진행되고 있나요?',
    timestamp: '10분 전',
    unreadCount: 2,
    avatar: '',
    isOnline: true
  },
  {
    id: 2,
    sender: '이디자인',
    lastMessage: 'UI 디자인 컨셉 공유드립니다. 확인 부탁드려요.',
    timestamp: '1시간 전',
    unreadCount: 1,
    avatar: '',
    isOnline: false
  },
  {
    id: 3,
    sender: '박매니저',
    lastMessage: '회의 시간 변경되었습니다. 오후 3시로 조정해주세요.',
    timestamp: '어제',
    unreadCount: 0,
    avatar: '',
    isOnline: true
  }
])

const openChat = (messageId: number) => {
  console.log('채팅 열기:', messageId)
  /* 실제로는 채팅 화면으로 라우팅 */
}

const startNewChat = () => {
  console.log('새 채팅 시작')
  /* 새 채팅 모달 또는 화면으로 이동 */
}

const searchMessages = () => {
  console.log('메시지 검색')
  /* 검색 기능 구현 */
}
</script>

<template>
  <div class="messages-view">
    <!-- 헤더 액션 -->
    <div class="messages-header">
      <div class="header-actions">
        <ElButton type="text" class="action-button" @click="searchMessages">
          <ElIcon><Search /></ElIcon>
        </ElButton>
        <ElButton type="text" class="action-button" @click="startNewChat">
          <ElIcon><Edit /></ElIcon>
        </ElButton>
      </div>
    </div>

    <!-- 메시지 목록 -->
    <div class="messages-list">
      <ElCard
        v-if="messages.length === 0"
        class="empty-state"
        shadow="never"
      >
        <ElEmpty
          description="아직 메시지가 없습니다"
          :image-size="120"
        >
          <ElButton type="primary" @click="startNewChat">
            <ElIcon><Message /></ElIcon>
            새 메시지 보내기
          </ElButton>
        </ElEmpty>
      </ElCard>

      <div v-else class="message-items">
        <div
          v-for="message in messages"
          :key="message.id"
          class="message-item"
          @click="openChat(message.id)"
        >
          <div class="message-avatar">
            <ElBadge 
              :is-dot="message.isOnline" 
              class="online-badge"
              :hidden="!message.isOnline"
            >
              <ElAvatar 
                :size="48"
                :icon="User"
                class="sender-avatar"
              />
            </ElBadge>
          </div>
          
          <div class="message-content">
            <div class="message-header">
              <div class="sender-name">{{ message.sender }}</div>
              <div class="message-time">{{ message.timestamp }}</div>
            </div>
            
            <div class="message-preview">
              <span class="message-text">{{ message.lastMessage }}</span>
              <ElBadge
                v-if="message.unreadCount > 0"
                :value="message.unreadCount"
                :max="99"
                class="unread-badge"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.messages-view {
  height: 100%;
  background: var(--app-bg-color);
}

/* 헤더 액션 */
.messages-header {
  padding: 16px;
  border-bottom: 1px solid var(--app-border-color);
  background: var(--app-surface-color);
}

.header-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.action-button {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.action-button:hover {
  background-color: var(--app-hover-color, rgba(0, 0, 0, 0.05));
}

.action-button:active {
  background-color: var(--app-active-color, rgba(0, 0, 0, 0.1));
  transform: scale(0.95);
}

.dark-mode .action-button:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.dark-mode .action-button:active {
  background-color: rgba(255, 255, 255, 0.15);
}

/* 메시지 목록 */
.messages-list {
  flex: 1;
  overflow-y: auto;
}

.empty-state {
  margin: 40px 16px;
  border-radius: 16px;
  background: var(--app-surface-color);
}

.empty-state :deep(.el-card__body) {
  padding: 40px 24px;
}

/* 메시지 아이템 */
.message-items {
  padding: 0;
}

.message-item {
  display: flex;
  align-items: center;
  padding: 16px;
  background: var(--app-surface-color);
  border-bottom: 1px solid var(--app-border-color);
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.message-item:hover {
  background-color: var(--app-hover-color, rgba(0, 0, 0, 0.03));
}

.message-item:active {
  background-color: var(--app-active-color, rgba(0, 0, 0, 0.05));
  transform: scale(0.98);
}

.dark-mode .message-item {
  background: var(--app-surface-color);
  border-bottom-color: var(--app-border-color);
}

.dark-mode .message-item:hover {
  background-color: rgba(255, 255, 255, 0.05);
}

.dark-mode .message-item:active {
  background-color: rgba(255, 255, 255, 0.1);
}

.message-item:last-child {
  border-bottom: none;
}

/* 아바타 영역 */
.message-avatar {
  margin-right: 12px;
  flex-shrink: 0;
}

.sender-avatar {
  background: var(--el-color-primary);
  color: white;
}

.online-badge :deep(.el-badge__content) {
  background-color: #67c23a;
  border: 2px solid var(--app-surface-color);
}

/* 메시지 컨텐츠 */
.message-content {
  flex: 1;
  min-width: 0;
}

.message-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.sender-name {
  font-size: 16px;
  font-weight: 600;
  color: var(--app-text-color);
}

.message-time {
  font-size: 12px;
  color: var(--app-text-secondary, #909399);
  flex-shrink: 0;
}

.message-preview {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.message-text {
  font-size: 14px;
  color: var(--app-text-secondary, #606266);
  line-height: 1.4;
  
  /* 텍스트 오버플로우 처리 */
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.unread-badge {
  margin-left: 8px;
  flex-shrink: 0;
}

.unread-badge :deep(.el-badge__content) {
  font-size: 11px;
  padding: 0 6px;
  min-width: 18px;
  height: 18px;
  line-height: 18px;
}

/* 스크롤바 스타일 */
.messages-list::-webkit-scrollbar {
  width: 0;
  background: transparent;
}

/* 모바일 최적화 */
@media (max-width: 375px) {
  .messages-header {
    padding: 12px;
  }
  
  .message-item {
    padding: 14px 12px;
  }
  
  .message-avatar {
    margin-right: 10px;
  }
}

/* 터치 타겟 최적화 */
@media (pointer: coarse) {
  .message-item {
    min-height: 72px;
  }
  
  .action-button {
    min-width: 44px;
    min-height: 44px;
  }
}

/* 애니메이션 효과 */
.message-item {
  transition: all 0.2s ease;
}

.message-item:active {
  transition: all 0.1s ease;
}
</style>
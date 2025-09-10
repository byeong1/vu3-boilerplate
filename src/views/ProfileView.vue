<script setup lang="ts">
import { ref } from 'vue'
import { ElCard, ElButton, ElIcon, ElRow, ElCol, ElAvatar } from 'element-plus'
import { User, Edit, Share, Setting, ArrowRight } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'

/* Element Plus 스타일 - 사용하는 컴포넌트만 */
import 'element-plus/es/components/card/style/css'
import 'element-plus/es/components/button/style/css'
import 'element-plus/es/components/icon/style/css'
import 'element-plus/es/components/row/style/css'
import 'element-plus/es/components/col/style/css'
import 'element-plus/es/components/avatar/style/css'

// 라우터 사용
const router = useRouter()

/* 사용자 데이터 (실제로는 API에서 가져옴) */
const userInfo = ref({
  name: '사용자',
  email: 'user@example.com',
  avatar: '',
  bio: '안녕하세요! Vue 3 보일러플레이트를 사용하는 개발자입니다.',
  stats: {
    posts: 42,
    followers: 1234,
    following: 567
  }
})
</script>

<template>
  <div class="profile-view">
    <!-- 프로필 헤더 -->
    <ElCard class="profile-header" shadow="never">
      <div class="profile-info">
        <ElAvatar 
          :size="80" 
          :icon="User"
          class="profile-avatar"
        />
        <div class="profile-details">
          <h2 class="profile-name">{{ userInfo.name }}</h2>
          <p class="profile-email">{{ userInfo.email }}</p>
          <p class="profile-bio">{{ userInfo.bio }}</p>
        </div>
      </div>
      
      <!-- 통계 -->
      <div class="profile-stats">
        <div class="stat-item">
          <div class="stat-value">{{ userInfo.stats.posts }}</div>
          <div class="stat-label">게시물</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">{{ userInfo.stats.followers }}</div>
          <div class="stat-label">팔로워</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">{{ userInfo.stats.following }}</div>
          <div class="stat-label">팔로잉</div>
        </div>
      </div>
      
      <!-- 액션 버튼 -->
      <div class="profile-actions">
        <ElRow :gutter="12">
          <ElCol :span="12">
            <ElButton type="primary" style="width: 100%;">
              <ElIcon><Edit /></ElIcon>
              프로필 편집
            </ElButton>
          </ElCol>
          <ElCol :span="12">
            <ElButton style="width: 100%;">
              <ElIcon><Share /></ElIcon>
              공유
            </ElButton>
          </ElCol>
        </ElRow>
      </div>
    </ElCard>
    
    <!-- 메뉴 섹션 -->
    <div class="profile-menu">
      <ElCard class="menu-card" shadow="never">
        <div class="menu-item" @click="router.push('/settings')">
          <div class="menu-icon">
            <ElIcon><Setting /></ElIcon>
          </div>
          <div class="menu-content">
            <div class="menu-title">설정</div>
            <div class="menu-desc">계정 및 앱 설정</div>
          </div>
          <div class="menu-arrow">
            <ElIcon><ArrowRight /></ElIcon>
          </div>
        </div>
      </ElCard>
    </div>
  </div>
</template>

<style scoped>
.profile-view {
  padding: 16px;
  width: 100%;
}

/* 프로필 헤더 */
.profile-header {
  margin-bottom: 16px;
  border-radius: 16px;
  background: var(--app-surface-color);
}

.profile-header :deep(.el-card__body) {
  padding: 24px;
}

.profile-info {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 24px;
}

.profile-avatar {
  background: var(--el-color-primary);
  color: white;
  flex-shrink: 0;
}

.profile-details {
  flex: 1;
  min-width: 0;
}

.profile-name {
  margin: 0 0 4px 0;
  font-size: 24px;
  font-weight: 700;
  color: var(--app-text-color);
}

.profile-email {
  margin: 0 0 8px 0;
  font-size: 14px;
  color: var(--app-text-secondary, #909399);
}

.profile-bio {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  color: var(--app-text-color);
}

/* 통계 */
.profile-stats {
  display: flex;
  justify-content: space-around;
  margin-bottom: 24px;
  padding: 16px 0;
  border-top: 1px solid var(--app-border-color);
  border-bottom: 1px solid var(--app-border-color);
}

.stat-item {
  text-align: center;
}

.stat-value {
  font-size: 20px;
  font-weight: 700;
  color: var(--app-text-color);
  margin-bottom: 4px;
}

.stat-label {
  font-size: 12px;
  color: var(--app-text-secondary, #909399);
}

/* 액션 버튼 */
.profile-actions {
  margin: 0;
}

/* 메뉴 섹션 */
.profile-menu {
  margin-top: 16px;
}

.menu-card {
  border-radius: 16px;
  background: var(--app-surface-color);
}

.menu-card :deep(.el-card__body) {
  padding: 0;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 16px 20px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  border-radius: 16px;
}

.menu-item:hover {
  background-color: var(--app-hover-color, rgba(0, 0, 0, 0.03));
}

.menu-item:active {
  background-color: var(--app-active-color, rgba(0, 0, 0, 0.05));
  transform: scale(0.98);
}

.dark-mode .menu-item:hover {
  background-color: rgba(255, 255, 255, 0.05);
}

.dark-mode .menu-item:active {
  background-color: rgba(255, 255, 255, 0.1);
}

.menu-icon {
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

.menu-icon .el-icon {
  font-size: 20px;
}

.menu-content {
  flex: 1;
  min-width: 0;
}

.menu-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--app-text-color);
  margin-bottom: 2px;
}

.menu-desc {
  font-size: 13px;
  color: var(--app-text-secondary, #909399);
}

.menu-arrow {
  color: var(--app-text-tertiary, #c0c4cc);
  margin-left: 12px;
  flex-shrink: 0;
}

/* 모바일 최적화 */
@media (max-width: 375px) {
  .profile-view {
    padding: 12px;
  }
  
  .profile-header :deep(.el-card__body) {
    padding: 20px;
  }
  
  .profile-info {
    margin-bottom: 20px;
  }
  
  .profile-stats {
    margin-bottom: 20px;
  }
}

/* 터치 타겟 최적화 */
@media (pointer: coarse) {
  .menu-item {
    min-height: 64px;
  }
}
</style>
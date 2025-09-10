/**
 * 공통 컴포넌트 모듈
 * 재사용 가능한 기본 UI 컴포넌트들
 */

// 컴포넌트 import
import AppButton from './AppButton.vue'
import AppCard from './AppCard.vue'
import AppLoading from './AppLoading.vue'

// 타입 정의
export interface ComponentModule {
  [key: string]: any
}

// 컴포넌트 export
export default {
  AppButton,
  AppCard,
  AppLoading
} as ComponentModule

// 개별 export
export { AppButton, AppCard, AppLoading }
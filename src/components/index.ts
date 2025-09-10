/**
 * 컴포넌트 통합 모듈
 * 모든 재사용 가능한 컴포넌트들을 관리하는 중앙 집중식 모듈
 */

import type { App } from 'vue'
import CommonComponents from './common'
import FormComponents from './forms'  
import DataComponents from './data'
import MediaComponents from './media'
import FeedbackComponents from './feedback'

// 기존 컴포넌트
import ThemeCustomizer from './ThemeCustomizer.vue'

// 모든 컴포넌트 통합
const AllComponents = {
  ...CommonComponents,
  ...FormComponents,
  ...DataComponents,
  ...MediaComponents,
  ...FeedbackComponents,
  ThemeCustomizer
}

// Vue 앱에 컴포넌트들을 전역 등록하는 플러그인
export const ComponentsPlugin = {
  install(app: App) {
    // 모든 컴포넌트를 전역으로 등록
    Object.entries(AllComponents).forEach(([name, component]) => {
      if (component && typeof component === 'object') {
        app.component(name, component)
      }
    })
  }
}

// 개별 모듈 export
export { CommonComponents, FormComponents, DataComponents, MediaComponents, FeedbackComponents }

// 기존 컴포넌트 export
export { ThemeCustomizer }

// 전체 컴포넌트 객체 export
export default AllComponents

// 타입 정의
export interface ComponentLibrary {
  [key: string]: any
}

export type { ComponentModule } from './common'
export type { FormComponentModule } from './forms'
export type { DataComponentModule } from './data'
export type { MediaComponentModule } from './media'
export type { FeedbackComponentModule } from './feedback'
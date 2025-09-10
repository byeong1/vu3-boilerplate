/**
 * 미디어 컴포넌트 모듈
 * 이미지, 비디오, 오디오 등 미디어 관련 컴포넌트들
 */

// 컴포넌트 import
import AppImageViewer from './AppImageViewer.vue'
// import AppVideoPlayer from './AppVideoPlayer.vue'
// import AppAudioPlayer from './AppAudioPlayer.vue'

// 타입 정의
export interface MediaComponentModule {
  [key: string]: any
}

// 컴포넌트 export
export default {
  AppImageViewer
  // AppVideoPlayer,
  // AppAudioPlayer
} as MediaComponentModule

// 개별 export
export { AppImageViewer }
// export { AppVideoPlayer, AppAudioPlayer }
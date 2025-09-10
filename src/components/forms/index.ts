/**
 * 폼 컴포넌트 모듈
 * 입력, 선택, 검증 등 폼 관련 컴포넌트들
 */

// 컴포넌트 import
import AppInput from './AppInput.vue'
// import AppForm from './AppForm.vue'
// import AppSelect from './AppSelect.vue'

// 타입 정의
export interface FormComponentModule {
  [key: string]: any
}

// 컴포넌트 export
export default {
  AppInput
  // AppForm,
  // AppSelect
} as FormComponentModule

// 개별 export
export { AppInput }
// export { AppForm, AppSelect }
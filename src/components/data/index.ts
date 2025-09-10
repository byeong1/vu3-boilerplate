/**
 * 데이터 표시 컴포넌트 모듈
 * 테이블, 리스트, 차트 등 데이터 표시 관련 컴포넌트들
 */

// 컴포넌트 import
import AppTable from './AppTable.vue'
// import AppChart from './AppChart.vue'
// import AppList from './AppList.vue'

// 타입 정의
export interface DataComponentModule {
  [key: string]: any
}

// 컴포넌트 export
export default {
  AppTable
  // AppChart,
  // AppList
} as DataComponentModule

// 개별 export
export { AppTable }
// export { AppChart, AppList }
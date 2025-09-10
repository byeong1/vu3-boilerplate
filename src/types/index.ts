// 전역 타입 정의

export interface User {
  id: number
  name: string
  email: string
  avatar?: string
  role: 'admin' | 'user'
  createdAt: Date
  updatedAt: Date
}

export interface ApiResponse<T = any> {
  success: boolean
  data: T
  message?: string
  errors?: string[]
}

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface PaginatedResponse<T = any> extends ApiResponse<T> {
  meta: PaginationMeta
}

// 컴포넌트 Props 타입
export interface BaseComponentProps {
  id?: string
  class?: string
  style?: Record<string, any>
}

// 라우터 관련 타입
export interface RouteMetaData {
  title?: string
  requiresAuth?: boolean
  roles?: string[]
  layout?: string
}
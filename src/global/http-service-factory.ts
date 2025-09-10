/**
 * HTTP Service Factory
 * Axios 기반 HTTP 인터셉터 서비스를 함수형으로 구현
 */

import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios'
import type { LoggerService } from './logger-service-factory'

export interface HttpConfig {
  baseURL?: string
  timeout?: number
  headers?: Record<string, string>
}

export interface HttpService {
  client: AxiosInstance
  get: <T = any>(url: string, config?: AxiosRequestConfig) => Promise<T>
  post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<T>
  put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<T>
  patch: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<T>
  delete: <T = any>(url: string, config?: AxiosRequestConfig) => Promise<T>
  setAuthToken: (token: string | null) => void
  getAuthToken: () => string | null
}

/**
 * HTTP Service Factory Function
 * Axios 인터셉터와 인증 토큰 관리 기능 제공
 */
export const createHttpService = (
  logger?: LoggerService,
  config: HttpConfig = {}
): HttpService => {
  const defaultConfig: HttpConfig = {
    baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json'
    }
  }

  const finalConfig = { ...defaultConfig, ...config }

  // Axios 인스턴스 생성
  const client = axios.create(finalConfig)

  let authToken: string | null = null

  const setAuthToken = (token: string | null): void => {
    authToken = token
    if (token) {
      localStorage.setItem('auth_token', token)
      logger?.debug('인증 토큰이 설정되었습니다.')
    } else {
      localStorage.removeItem('auth_token')
      logger?.debug('인증 토큰이 제거되었습니다.')
    }
  }

  const getAuthToken = (): string | null => {
    if (!authToken) {
      authToken = localStorage.getItem('auth_token')
    }
    return authToken
  }

  // 초기 토큰 로드
  setAuthToken(localStorage.getItem('auth_token'))

  // 요청 인터셉터
  client.interceptors.request.use(
    (config) => {
      const token = getAuthToken()
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }

      const method = config.method?.toUpperCase()
      const url = config.url
      logger?.debug(`HTTP 요청: ${method} ${url}`)

      return config
    },
    (error) => {
      logger?.error('HTTP 요청 인터셉터 에러', error)
      return Promise.reject(error)
    }
  )

  // 응답 인터셉터
  client.interceptors.response.use(
    (response: AxiosResponse) => {
      const { status, config } = response
      const method = config.method?.toUpperCase()
      const url = config.url

      logger?.debug(`HTTP 응답: ${status} ${method} ${url}`)

      return response
    },
    (error) => {
      const { response, config } = error

      if (response) {
        const { status, statusText } = response
        const method = config?.method?.toUpperCase()
        const url = config?.url

        logger?.error(`HTTP 응답 에러: ${status} ${statusText} ${method} ${url}`, error)

        // 인증 에러 처리 (401 Unauthorized)
        if (status === 401) {
          logger?.warn('인증 토큰이 만료되었습니다. 로그아웃 처리합니다.')
          setAuthToken(null)

          // 로그인 페이지로 리다이렉트 (Vue Router 사용 시)
          if (typeof window !== 'undefined') {
            window.location.href = '/login'
          }
        }

        // 서버 에러 처리 (5xx)
        if (status >= 500) {
          logger?.error('서버 내부 오류가 발생했습니다.')
        }
      } else if (error.request) {
        // 네트워크 에러
        logger?.error('네트워크 오류가 발생했습니다.', error)
      } else {
        // 기타 에러
        logger?.error('HTTP 요청 설정 오류', error)
      }

      return Promise.reject(error)
    }
  )

  // HTTP 메서드 래퍼 함수들
  const get = async <T = any>(url: string, config?: AxiosRequestConfig): Promise<T> => {
    const response = await client.get<T>(url, config)
    return response.data
  }

  const post = async <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> => {
    const response = await client.post<T>(url, data, config)
    return response.data
  }

  const put = async <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> => {
    const response = await client.put<T>(url, data, config)
    return response.data
  }

  const patch = async <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> => {
    const response = await client.patch<T>(url, data, config)
    return response.data
  }

  const deleteMethod = async <T = any>(url: string, config?: AxiosRequestConfig): Promise<T> => {
    const response = await client.delete<T>(url, config)
    return response.data
  }

  return {
    client,
    get,
    post,
    put,
    patch,
    delete: deleteMethod,
    setAuthToken,
    getAuthToken
  }
}

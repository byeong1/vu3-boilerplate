/**
 * Global Services Type Definitions
 * 전역 서비스들의 타입 정의 및 Symbol 키 관리
 */

import type { ExceptionService } from '#/global/exception-service-factory'
import type { HttpService } from '#/global/http-service-factory'
import type { LoggerService } from '#/global/logger-service-factory'
import type { InjectionKey } from 'vue'

/**
 * Injection Keys for Type-Safe Provide/Inject
 * Symbol 키를 사용하여 타입 안전한 의존성 주입 구현
 */

// Logger Service Injection Key
export const LoggerServiceKey: InjectionKey<LoggerService> = Symbol('LoggerService')

// HTTP Service Injection Key
export const HttpServiceKey: InjectionKey<HttpService> = Symbol('HttpService')

// Exception Service Injection Key
export const ExceptionServiceKey: InjectionKey<ExceptionService> = Symbol('ExceptionService')

/**
 * Global Services Interface
 * 모든 전역 서비스를 포함하는 인터페이스
 */
export interface GlobalServices {
  logger: LoggerService
  http: HttpService
  exception: ExceptionService
}

/**
 * Service Configuration Types
 */
export interface ServiceConfig {
  logger?: {
    level?: 'DEBUG' | 'INFO' | 'WARN' | 'ERROR'
    enableHistory?: boolean
  }
  http?: {
    baseURL?: string
    timeout?: number
    headers?: Record<string, string>
  }
  exception?: {
    enableMonitoring?: boolean
    monitoringUrl?: string
  }
}

/**
 * Vue Global Properties Extension
 * Vue 컴포넌트에서 this.$services로 접근 가능하도록 타입 확장
 */
declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $services: GlobalServices
  }
}

/**
 * Environment Variables Extension
 * import.meta.env의 타입 정의
 */
declare module '@vue/runtime-core' {
  interface ImportMetaEnv {
    VITE_API_BASE_URL?: string
    VITE_ERROR_MONITORING_URL?: string
    VITE_LOG_LEVEL?: 'DEBUG' | 'INFO' | 'WARN' | 'ERROR'
  }
}
